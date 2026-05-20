const db = require('../config/db');

exports.create = (req, res) => {
  const { product_id, contenu } = req.body;

  if (!product_id || !contenu?.trim()) {
    return res.status(400).json({ message: 'product_id et contenu requis' });
  }

  db.query(
    'INSERT INTO commentaires (user_id, product_id, contenu, valide) VALUES (?, ?, ?, 0)',
    [req.user.id, product_id, contenu.trim()],
    (err) => {
      if (err) return res.status(500).json({ message: err.message });
      res.status(201).json({
        message: 'Commentaire soumis. Il sera publié après validation par un éditeur.',
      });
    }
  );
};

exports.getPending = (req, res) => {
  db.query(
    `SELECT c.*, u.nom AS author_name, u.email, p.name AS product_name
     FROM commentaires c
     JOIN users u ON c.user_id = u.id
     JOIN products p ON c.product_id = p.id
     WHERE c.valide = 0
     ORDER BY c.created_at ASC`,
    (err, results) => {
      if (err) return res.status(500).json({ message: err.message });
      res.json(results);
    }
  );
};

exports.validate = (req, res) => {
  db.query(
    'UPDATE commentaires SET valide = 1 WHERE id = ?',
    [req.params.id],
    (err, result) => {
      if (err) return res.status(500).json({ message: err.message });
      if (!result.affectedRows) {
        return res.status(404).json({ message: 'Commentaire introuvable' });
      }
      res.json({ message: 'Commentaire validé' });
    }
  );
};

exports.reject = (req, res) => {
  db.query('DELETE FROM commentaires WHERE id = ?', [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ message: err.message });
    if (!result.affectedRows) {
      return res.status(404).json({ message: 'Commentaire introuvable' });
    }
    res.json({ message: 'Commentaire rejeté' });
  });
};
