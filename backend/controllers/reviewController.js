const db = require('../config/db');

exports.create = (req, res) => {
  const { product_id, author, rating, comment } = req.body;

  if (!product_id || !author || !rating) {
    return res.status(400).json({ message: 'Champs obligatoires manquants' });
  }

  db.query(
    'INSERT INTO reviews (product_id, author, rating, comment) VALUES (?, ?, ?, ?)',
    [product_id, author, rating, comment || ''],
    (err) => {
      if (err) return res.status(500).json({ message: err.message });
      res.status(201).json({ message: 'Avis ajouté' });
    }
  );
};
