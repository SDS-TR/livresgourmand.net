const db = require('../config/db');

exports.create = (req, res) => {
  const { nom, email, sujet, message } = req.body;

  if (!nom || !email || !message) {
    return res.status(400).json({ message: 'nom, email et message requis' });
  }

  db.query(
    'INSERT INTO contact_messages (nom, email, sujet, message) VALUES (?, ?, ?, ?)',
    [nom, email, sujet || '', message],
    (err) => {
      if (err) return res.status(500).json({ message: err.message });
      res.status(201).json({
        message: 'Message envoyé. Nous vous répondrons dans les plus brefs délais.',
      });
    }
  );
};
