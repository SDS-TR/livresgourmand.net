const db = require('../config/db');
const orderController = require('./orderController');

const OPTIONS = [
  'Excellent ouvrage',
  'Très utile au quotidien',
  'Recettes accessibles',
  'Belles illustrations',
  'Un peu complexe',
];

exports.getOptions = (req, res) => {
  res.json(OPTIONS);
};

exports.create = (req, res) => {
  const { product_id, note, option_label } = req.body;
  const userId = req.user.id;

  if (!product_id || !note) {
    return res.status(400).json({ message: 'product_id et note requis' });
  }

  orderController.hasPurchased(userId, product_id, (err, purchased) => {
    if (err) return res.status(500).json({ message: err.message });
    if (!purchased) {
      return res.status(403).json({
        message: 'Vous devez avoir acheté cet ouvrage pour laisser un avis.',
      });
    }

    db.query(
      'INSERT INTO avis (user_id, product_id, note, option_label) VALUES (?, ?, ?, ?)',
      [userId, product_id, note, option_label || null],
      (insertErr) => {
        if (insertErr) {
          if (insertErr.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({ message: 'Vous avez déjà noté cet ouvrage.' });
          }
          return res.status(500).json({ message: insertErr.message });
        }
        res.status(201).json({ message: 'Avis publié' });
      }
    );
  });
};
