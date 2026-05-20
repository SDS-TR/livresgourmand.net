const db = require('../config/db');
const bcrypt = require('bcrypt');

exports.getAll = (req, res) => {
  db.query(
    'SELECT id, email, nom, role, actif, created_at FROM users ORDER BY created_at DESC',
    (err, results) => {
      if (err) return res.status(500).json({ message: err.message });
      res.json(results);
    }
  );
};

exports.updateRole = (req, res) => {
  const { role } = req.body;
  const allowed = ['client', 'editeur', 'gestionnaire', 'administrateur'];

  if (!allowed.includes(role)) {
    return res.status(400).json({ message: 'Rôle invalide' });
  }

  db.query(
    'UPDATE users SET role = ? WHERE id = ?',
    [role, req.params.id],
    (err, result) => {
      if (err) return res.status(500).json({ message: err.message });
      if (!result.affectedRows) {
        return res.status(404).json({ message: 'Utilisateur introuvable' });
      }
      res.json({ message: 'Rôle mis à jour' });
    }
  );
};

exports.toggleActive = (req, res) => {
  db.query(
    'UPDATE users SET actif = NOT actif WHERE id = ?',
    [req.params.id],
    (err, result) => {
      if (err) return res.status(500).json({ message: err.message });
      if (!result.affectedRows) {
        return res.status(404).json({ message: 'Utilisateur introuvable' });
      }
      res.json({ message: 'Statut du compte modifié' });
    }
  );
};

exports.createBackOffice = (req, res) => {
  const { email, password, nom, role } = req.body;
  const allowed = ['editeur', 'gestionnaire', 'administrateur'];

  if (!allowed.includes(role)) {
    return res.status(400).json({ message: 'Rôle back-office requis' });
  }

  const hashed = bcrypt.hashSync(password, 10);

  db.query(
    'INSERT INTO users (email, password, nom, role) VALUES (?, ?, ?, ?)',
    [email, hashed, nom || '', role],
    (err) => {
      if (err) {
        if (err.code === 'ER_DUP_ENTRY') {
          return res.status(409).json({ message: 'Courriel déjà utilisé' });
        }
        return res.status(500).json({ message: err.message });
      }
      res.status(201).json({ message: 'Compte créé' });
    }
  );
};
