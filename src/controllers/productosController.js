const pool = require('../db/connection');

const getProductos = async (req, res) => {
  try {
    const result = await pool.query('SELECT p.*, c.nombre as categoria FROM productos p LEFT JOIN categorias c ON p.categoria_id = c.id WHERE p.activo = true ORDER BY p.nombre');
    res.json(result.rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
};
const getProducto = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM productos WHERE id = $1', [req.params.id]);
    if (result.rows.length === 0) return res.status(404).json({ mensaje: 'No encontrado' });
    res.json(result.rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
};
const createProducto = async (req, res) => {
  const { codigo, nombre, descripcion, precio, stock_minimo, stock_actual, categoria_id } = req.body;
  try {
    const result = await pool.query('INSERT INTO productos (codigo, nombre, descripcion, precio, stock_minimo, stock_actual, categoria_id) VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *', [codigo, nombre, descripcion, precio, stock_minimo||5, stock_actual||0, categoria_id]);
    res.status(201).json(result.rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
};
const updateProducto = async (req, res) => {
  const { nombre, descripcion, precio, stock_minimo, stock_actual, categoria_id } = req.body;
  try {
    const result = await pool.query('UPDATE productos SET nombre=$1, descripcion=$2, precio=$3, stock_minimo=$4, stock_actual=$5, categoria_id=$6 WHERE id=$7 RETURNING *', [nombre, descripcion, precio, stock_minimo, stock_actual, categoria_id, req.params.id]);
    res.json(result.rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
};
const deleteProducto = async (req, res) => {
  try {
    await pool.query('UPDATE productos SET activo = false WHERE id = $1', [req.params.id]);
    res.json({ mensaje: 'Producto eliminado' });
  } catch (err) { res.status(500).json({ error: err.message }); }
};
const getStockBajo = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM productos WHERE stock_actual <= stock_minimo AND activo = true');
    res.json(result.rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
};
module.exports = { getProductos, getProducto, createProducto, updateProducto, deleteProducto, getStockBajo };