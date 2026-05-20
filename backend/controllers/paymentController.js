const db = require('../config/db');
const { fulfillOrder } = require('../utils/fulfillOrder');

let stripe = null;
if (process.env.STRIPE_SECRET_KEY) {
  stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
}

const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';

exports.createCheckoutSession = (req, res) => {
  const { orderId } = req.body;

  if (!orderId) {
    return res.status(400).json({ message: 'orderId requis' });
  }

  db.query('SELECT * FROM orders WHERE id = ?', [orderId], async (err, orders) => {
    if (err) return res.status(500).json({ message: err.message });
    if (!orders.length) {
      return res.status(404).json({ message: 'Commande introuvable' });
    }

    const order = orders[0];

    if (
      req.user &&
      order.user_id &&
      order.user_id !== req.user.id &&
      order.user_email !== req.user.email
    ) {
      return res.status(403).json({ message: 'Accès refusé' });
    }

    db.query(
      'SELECT * FROM order_items WHERE order_id = ?',
      [orderId],
      async (itemsErr, items) => {
        if (itemsErr) return res.status(500).json({ message: itemsErr.message });

        db.query(
          'INSERT INTO payments (order_id, montant, statut) VALUES (?, ?, ?)',
          [orderId, order.total, 'en_attente'],
          async (payErr) => {
            if (payErr) return res.status(500).json({ message: payErr.message });

            if (!stripe) {
              fulfillOrder(orderId, (fulfillErr) => {
                if (fulfillErr) {
                  return res.status(500).json({ message: fulfillErr.message });
                }
                db.query(
                  'UPDATE payments SET statut = ? WHERE order_id = ?',
                  ['simule', orderId]
                );
                return res.json({
                  simulated: true,
                  url: `${frontendUrl}/paiement/succes?order=${orderId}`,
                });
              });
              return;
            }

            try {
              const line_items = items.map((item) => ({
                price_data: {
                  currency: 'cad',
                  product_data: { name: item.product_name },
                  unit_amount: Math.round(Number(item.price) * 100),
                },
                quantity: item.quantity,
              }));

              const session = await stripe.checkout.sessions.create({
                mode: 'payment',
                payment_method_types: ['card'],
                line_items,
                success_url: `${frontendUrl}/paiement/succes?session_id={CHECKOUT_SESSION_ID}`,
                cancel_url: `${frontendUrl}/paiement/annule?order=${orderId}`,
                metadata: { orderId: String(orderId) },
              });

              db.query(
                'UPDATE payments SET stripe_session_id = ? WHERE order_id = ?',
                [session.id, orderId]
              );

              res.json({ url: session.url, sessionId: session.id });
            } catch (stripeErr) {
              res.status(500).json({ message: stripeErr.message });
            }
          }
        );
      }
    );
  });
};

exports.webhook = (req, res) => {
  if (!stripe || !process.env.STRIPE_WEBHOOK_SECRET) {
    return res.status(200).send('Webhook ignoré (mode simulation)');
  }

  const sig = req.headers['stripe-signature'];
  let event;

  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    const orderId = session.metadata?.orderId;

    if (orderId) {
      fulfillOrder(orderId, () => {});
    }
  }

  res.json({ received: true });
};

exports.getMyPayments = (req, res) => {
  db.query(
    `SELECT p.id, p.montant, p.statut, p.created_at, o.id AS order_id, o.status AS order_status
     FROM payments p
     JOIN orders o ON p.order_id = o.id
     WHERE o.user_id = ? OR o.user_email = ?
     ORDER BY p.created_at DESC`,
    [req.user.id, req.user.email],
    (err, results) => {
      if (err) return res.status(500).json({ message: err.message });
      res.json(results);
    }
  );
};

exports.getAllPayments = (req, res) => {
  db.query(
    `SELECT p.id, p.montant, p.statut, p.stripe_session_id, p.created_at,
            o.id AS order_id, o.user_email, o.payment_status
     FROM payments p
     JOIN orders o ON p.order_id = o.id
     ORDER BY p.created_at DESC`,
    (err, results) => {
      if (err) return res.status(500).json({ message: err.message });
      res.json(results);
    }
  );
};

exports.confirmSession = (req, res) => {
  const { session_id } = req.query;

  if (!session_id) {
    return res.status(400).json({ message: 'session_id manquant' });
  }

  if (!stripe) {
    return res.json({ ok: true, simulated: true });
  }

  stripe.checkout.sessions
    .retrieve(session_id)
    .then((session) => {
      const orderId = session.metadata?.orderId;
      if (session.payment_status === 'paid' && orderId) {
        fulfillOrder(orderId, (err) => {
          if (err) return res.status(500).json({ message: err.message });
          res.json({ ok: true, orderId });
        });
      } else {
        res.json({ ok: false });
      }
    })
    .catch((e) => res.status(500).json({ message: e.message }));
};
