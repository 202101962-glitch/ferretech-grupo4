const pool = require('../db/connection');

const getOrdenes = async (req, res) => {
  try {
    const result = await pool.query('SELECT o.*, p.nombre as proveedor, u.nombre as usuario FROM ordenes_compra o JOIN proveedores p ON o.proveedor_id = p.id JOIN usuarios u ON o.usuario_id = u.id ORDER BY o.fecha_orden DESC');
    res.json(result.rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const createOrden = async (req, res) => {
  const { proveedor_id, observaciones, detalles } = req.body;
  const usuario_id = req.usuario.id;
  try {
    const numero = 'ORD-' + Date.now();
    const orden = await pool.query('INSERT INTO ordenes_compra (numero_orden, proveedor_id, usuario_id, observaciones) VALUES ($1,$2,$3,$4) RETURNING *', [numero, proveedor_id, usuario_id, observaciones]);
    const orden_id = orden.rows[0].id;
    if (detalles && detalles.length > 0) {
      for (const d of detalles) {
        await pool.query('INSERT INTO detalle_orden_compra (orden_id, producto_id, cantidad, precio_unitario) VALUES ($1,$2,$3,$4)', [orden_id, d.producto_id, d.cantidad, d.precio_unitario]);
      }
    }
    res.status(201).json(orden.rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const cambiarEstado = async (req, res) => {
  const { id } = req.params;
  const { estado } = req.body;
  try {
    const result = await pool.query('UPDATE ordenes_compra SET estado = $1 WHERE id = $2 RETURNING *', [estado, id]);
    res.json(result.rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

module.exports = { getOrdenes, createOrden, cambiarEstado };