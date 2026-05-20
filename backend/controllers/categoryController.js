const db = require('../config/db');

exports.getAll = (req, res) => {
  db.query('SELECT * FROM categories ORDER BY name ASC', (err, results) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json(results);
  });
};

exports.create = (req, res) => {
  const { name, description } = req.body;
  db.query(
    'INSERT INTO categories (name, description) VALUES (?, ?)',
    [name, description || ''],
    (err) => {
      if (err) return res.status(500).json({ message: err.message });
      res.status(201).json({ message: 'Catégorie ajoutée' });
    }
  );
};

exports.update = (req, res) => {
  const { name, description } = req.body;
  db.query(
    'UPDATE categories SET name=?, description=? WHERE id=?',
    [name, description || '', req.params.id],
    (err) => {
      if (err) return res.status(500).json({ message: err.message });
      res.json({ message: 'Catégorie modifiée' });
    }
  );
};

exports.delete = (req, res) => {
  db.query('DELETE FROM categories WHERE id=?', [req.params.id], (err) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json({ message: 'Catégorie supprimée' });
  });
};
