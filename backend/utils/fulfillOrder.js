const db = require('../config/db');

const fulfillOrder = (orderId, callback) => {
  db.query(
    'UPDATE orders SET payment_status = ?, status = ? WHERE id = ?',
    ['paye', 'confirmee', orderId],
    (err) => {
      if (err) return callback(err);

      db.query(
        'UPDATE payments SET statut = ? WHERE order_id = ?',
        ['reussi', orderId],
        (payErr) => {
          if (payErr) return callback(payErr);

          db.query(
            'SELECT * FROM order_items WHERE order_id = ?',
            [orderId],
            (itemsErr, items) => {
              if (itemsErr) return callback(itemsErr);

              items?.forEach((item) => {
                db.query(
                  'UPDATE products SET stock = GREATEST(stock - ?, 0), popularite = popularite + ? WHERE id = ?',
                  [item.quantity, item.quantity, item.product_id]
                );
              });

              callback(null);
            }
          );
        }
      );
    }
  );
};

module.exports = { fulfillOrder };
