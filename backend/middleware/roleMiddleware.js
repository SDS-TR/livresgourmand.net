const BACK_OFFICE = ['editeur', 'gestionnaire', 'administrateur'];

module.exports = (...roles) => (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ message: 'Authentification requise' });
  }

  const userRole = req.user.role === 'admin' ? 'administrateur' : req.user.role;

  if (roles.length && !roles.includes(userRole)) {
    return res.status(403).json({ message: 'Accès refusé pour ce rôle' });
  }

  req.user.role = userRole;
  next();
};

module.exports.BACK_OFFICE = BACK_OFFICE;
