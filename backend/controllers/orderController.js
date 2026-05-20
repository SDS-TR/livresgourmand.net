const db = require('../config/db');

const createOrderRecord = (data, callback) => {
  const { items, user_id, user_email, adresse_livraison, type_livraison } = data;

  if (!items?.length) {
    return callback({ status: 400, message: 'Le panier est vide' });
  }

  const total = items.reduce(
    (sum, item) => sum + Number(item.price) * Number(item.quantity),
    0
  );

  db.query(
    `INSERT INTO orders (user_id, user_email, adresse_livraison, type_livraison, total, status, payment_status)
     VALUES (?, ?, ?, ?, ?, 'en_attente', 'en_attente')`,
    [
      user_id || null,
      user_email || 'invite',
      adresse_livraison || '',
      type_livraison || 'standard',
      total,
    ],
    (err, result) => {
      if (err) return callback({ status: 500, message: err.message });

      const orderId = result.insertId;
      const values = items.map((item) => [
        orderId,
        item.id,
        item.name,
        item.quantity,
        item.price,
      ]);

      db.query(
        'INSERT INTO order_items (order_id, product_id, product_name, quantity, price) VALUES ?',
        [values],
        (itemsErr) => {
          if (itemsErr) return callback({ status: 500, message: itemsErr.message });
          callback(null, { orderId, total });
        }
      );
    }
  );
};

exports.createPending = (req, res) => {
  const { items, adresse_livraison, type_livraison } = req.body;
  const user_id = req.user?.id || null;
  const user_email = req.user?.email || req.body.user_email || 'invite';

  createOrderRecord(
    { items, user_id, user_email, adresse_livraison, type_livraison },
    (err, data) => {
      if (err) return res.status(err.status || 500).json({ message: err.message });
      res.status(201).json({
        message: 'Commande créée — procédez au paiement',
        orderId: data.orderId,
        total: data.total,
      });
    }
  );
};

exports.getMine = (req, res) => {
  db.query(
    `SELECT o.*, COUNT(oi.id) AS item_count
     FROM orders o
     LEFT JOIN order_items oi ON o.id = oi.order_id
     WHERE o.user_id = ? OR o.user_email = ?
     GROUP BY o.id
     ORDER BY o.created_at DESC`,
    [req.user.id, req.user.email],
    (err, results) => {
      if (err) return res.status(500).json({ message: err.message });
      res.json(results);
    }
  );
};

exports.getAll = (req, res) => {
  db.query(
    `SELECT o.*, COUNT(oi.id) AS item_count
     FROM orders o
     LEFT JOIN order_items oi ON o.id = oi.order_id
     GROUP BY o.id
     ORDER BY o.created_at DESC`,
    (err, results) => {
      if (err) return res.status(500).json({ message: err.message });
      res.json(results);
    }
  );
};

exports.getById = (req, res) => {
  db.query('SELECT * FROM orders WHERE id = ?', [req.params.id], (err, orders) => {
    if (err) return res.status(500).json({ message: err.message });
    if (!orders.length) {
      return res.status(404).json({ message: 'Commande introuvable' });
    }

    const order = orders[0];
    if (
      req.user.role === 'client' &&
      order.user_id !== req.user.id &&
      order.user_email !== req.user.email
    ) {
      return res.status(403).json({ message: 'Accès refusé' });
    }

    db.query(
      'SELECT * FROM order_items WHERE order_id = ?',
      [req.params.id],
      (itemsErr, items) => {
        if (itemsErr) return res.status(500).json({ message: itemsErr.message });
        res.json({ ...order, items });
      }
    );
  });
};

exports.hasPurchased = (userId, productId, callback) => {
  db.query(
    `SELECT 1 FROM order_items oi
     JOIN orders o ON oi.order_id = o.id
     WHERE o.user_id = ? AND oi.product_id = ? AND o.payment_status = 'paye' LIMIT 1`,
    [userId, productId],
    (err, rows) => callback(err, rows?.length > 0)
  );
};

module.exports.createOrderRecord = createOrderRecord;
