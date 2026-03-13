const pool = require('../db/connection');

const getProveedores = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM proveedores WHERE activo = true ORDER BY nombre');
    res.json(result.rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const createProveedor = async (req, res) => {
  const { nombre, contacto, telefono, email, direccion } = req.body;
  try {
    const result = await pool.query('INSERT INTO proveedores (nombre, contacto, telefono, email, direccion) VALUES ($1,$2,$3,$4,$5) RETURNING *', [nombre, contacto, telefono, email, direccion]);
    res.status(201).json(result.rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const updateProveedor = async (req, res) => {
  const { nombre, contacto, telefono, email, direccion } = req.body;
  try {
    const result = await pool.query('UPDATE proveedores SET nombre=$1, contacto=$2, telefono=$3, email=$4, direccion=$5 WHERE id=$6 RETURNING *', [nombre, contacto, telefono, email, direccion, req.params.id]);
    res.json(result.rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const deleteProveedor = async (req, res) => {
  try {
    await pool.query('UPDATE proveedores SET activo=false WHERE id=$1', [req.params.id]);
    res.json({ mensaje: 'Proveedor eliminado' });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

module.exports = { getProveedores, createProveedor, updateProveedor, deleteProveedor };