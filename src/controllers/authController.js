const pool = require('../db/connection');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const register = async (req, res) => {
  const { nombre, email, password, rol_id } = req.body;
  try {
    const existe = await pool.query('SELECT id FROM usuarios WHERE email = $1', [email]);
    if (existe.rows.length > 0) {
      return res.status(400).json({ mensaje: 'El email ya está registrado' });
    }
    const hash = await bcrypt.hash(password, 10);
    const result = await pool.query(
      'INSERT INTO usuarios (nombre, email, password, rol_id) VALUES ($1,$2,$3,$4) RETURNING id, nombre, email',
      [nombre, email, hash, rol_id || 2]
    );
    res.status(201).json({ mensaje: 'Usuario registrado', usuario: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const login = async (req, res) => {
  const { email, password } = req.body;
  console.log('Login intento:', email, password);
  try {
    const result = await pool.query(
      'SELECT u.*, r.nombre as rol FROM usuarios u JOIN roles r ON u.rol_id = r.id WHERE u.email = $1 AND u.activo = true',
      [email]
    );
    console.log('Usuario encontrado:', result.rows.length);
    if (result.rows.length === 0) {
      return res.status(401).json({ mensaje: 'Credenciales incorrectas' });
    }
    const usuario = result.rows[0];
    const valido = await bcrypt.compare(password, usuario.password);
    console.log('Password valido:', valido);
    if (!valido) {
      return res.status(401).json({ mensaje: 'Credenciales incorrectas' });
    }
    const token = jwt.sign(
      { id: usuario.id, email: usuario.email, rol: usuario.rol },
      process.env.JWT_SECRET,
      { expiresIn: '8h' }
    );
    res.json({ token, usuario: { id: usuario.id, nombre: usuario.nombre, email: usuario.email, rol: usuario.rol } });
  } catch (err) {
    console.log('ERROR:', err.message);
    res.status(500).json({ error: err.message });
  }
};

module.exports = { register, login };