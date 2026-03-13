const jwt = require('jsonwebtoken');

const verificarToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ mensaje: 'Token requerido' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.usuario = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ mensaje: 'Token invalido' });
  }
};

const soloAdmin = (req, res, next) => {
  if (req.usuario.rol !== 'Administrador') return res.status(403).json({ mensaje: 'Solo admins' });
  next();
};

module.exports = { verificarToken, soloAdmin };