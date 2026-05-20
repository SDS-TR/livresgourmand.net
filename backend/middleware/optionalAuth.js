const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return next();

  const token = authHeader.startsWith('Bearer ')
    ? authHeader.slice(7)
    : authHeader;

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    if (req.user.role === 'admin') req.user.role = 'administrateur';
    if (req.user.role === 'user') req.user.role = 'client';
  } catch {
    /* ignore invalid token */
  }
  next();
};
