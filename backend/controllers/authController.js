const db = require('../config/db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const mapRole = (role) => {
  if (role === 'admin') return 'administrateur';
  if (role === 'user') return 'client';
  return role;
};

exports.register = (req, res) => {
  const { email, password, nom } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Courriel et mot de passe requis' });
  }

  const hashedPassword = bcrypt.hashSync(password, 10);

  db.query(
    'INSERT INTO users (email, password, nom, role) VALUES (?, ?, ?, ?)',
    [email, hashedPassword, nom || '', 'client'],
    (err) => {
      if (err) {
        if (err.code === 'ER_DUP_ENTRY') {
          return res.status(409).json({ message: 'Courriel déjà utilisé' });
        }
        return res.status(500).json({ message: err.message });
      }
      res.status(201).json({ message: 'Compte client créé' });
    }
  );
};

exports.login = (req, res) => {
  const { email, password } = req.body;

  db.query('SELECT * FROM users WHERE email = ?', [email], (err, results) => {
    if (err) return res.status(500).json({ message: err.message });
    if (!results.length) {
      return res.status(401).json({ message: 'Identifiants invalides' });
    }

    const user = results[0];

    if (user.actif === 0) {
      return res.status(403).json({ message: 'Compte suspendu' });
    }

    const valid = bcrypt.compareSync(password, user.password);
    if (!valid) {
      return res.status(401).json({ message: 'Identifiants invalides' });
    }

    const role = mapRole(user.role);

    const token = jwt.sign(
      { id: user.id, email: user.email, role, nom: user.nom },
      process.env.JWT_SECRET,
      { expiresIn: '8h' }
    );

    res.json({
      token,
      user: { id: user.id, email: user.email, role, nom: user.nom },
    });
  });
};
