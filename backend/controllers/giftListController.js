const crypto = require('crypto');
const db = require('../config/db');

const generateCode = () => crypto.randomBytes(4).toString('hex').toUpperCase();

exports.create = (req, res) => {
  const { titre, items } = req.body;
  const code = generateCode();

  db.query(
    'INSERT INTO gift_lists (user_id, titre, code_partage) VALUES (?, ?, ?)',
    [req.user.id, titre || 'Ma liste de cadeaux', code],
    (err, result) => {
      if (err) return res.status(500).json({ message: err.message });

      const listId = result.insertId;

      if (items?.length) {
        const values = items.map((i) => [listId, i.product_id, i.quantity || 1]);
        db.query(
          'INSERT INTO gift_list_items (gift_list_id, product_id, quantity) VALUES ?',
          [values],
          () => res.status(201).json({ id: listId, code_partage: code })
        );
      } else {
        res.status(201).json({ id: listId, code_partage: code });
      }
    }
  );
};

exports.getMine = (req, res) => {
  db.query(
    'SELECT * FROM gift_lists WHERE user_id = ? ORDER BY created_at DESC',
    [req.user.id],
    (err, lists) => {
      if (err) return res.status(500).json({ message: err.message });
      res.json(lists);
    }
  );
};

exports.getByCode = (req, res) => {
  const code = (req.params.code || '').toUpperCase();

  db.query(
    'SELECT * FROM gift_lists WHERE code_partage = ?',
    [code],
    (err, lists) => {
      if (err) return res.status(500).json({ message: err.message });
      if (!lists.length) {
        return res.status(404).json({ message: 'Liste introuvable' });
      }

      const list = lists[0];

      db.query(
        `SELECT gli.*, p.name, p.price, p.image, p.stock
         FROM gift_list_items gli
         JOIN products p ON gli.product_id = p.id
         WHERE gli.gift_list_id = ? AND p.stock > 0`,
        [list.id],
        (itemsErr, items) => {
          if (itemsErr) return res.status(500).json({ message: itemsErr.message });
          res.json({ ...list, items });
        }
      );
    }
  );
};

exports.addItem = (req, res) => {
  const { product_id, quantity } = req.body;

  db.query(
    'SELECT id FROM gift_lists WHERE id = ? AND user_id = ?',
    [req.params.id, req.user.id],
    (err, lists) => {
      if (err) return res.status(500).json({ message: err.message });
      if (!lists.length) return res.status(404).json({ message: 'Liste introuvable' });

      db.query(
        'INSERT INTO gift_list_items (gift_list_id, product_id, quantity) VALUES (?, ?, ?)',
        [req.params.id, product_id, quantity || 1],
        (insertErr) => {
          if (insertErr) return res.status(500).json({ message: insertErr.message });
          res.status(201).json({ message: 'Article ajouté à la liste' });
        }
      );
    }
  );
};

exports.delete = (req, res) => {
  db.query(
    'DELETE FROM gift_lists WHERE id = ? AND user_id = ?',
    [req.params.id, req.user.id],
    (err, result) => {
      if (err) return res.status(500).json({ message: err.message });
      if (!result.affectedRows) {
        return res.status(404).json({ message: 'Liste introuvable' });
      }
      res.json({ message: 'Liste supprimée' });
    }
  );
};
