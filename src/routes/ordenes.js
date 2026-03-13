const express = require('express');
const router = express.Router();
const { getOrdenes, createOrden, cambiarEstado } = require('../controllers/ordenesController');
const { verificarToken } = require('../middleware/authMiddleware');
router.get('/', verificarToken, getOrdenes);
router.post('/', verificarToken, createOrden);
router.patch('/:id/estado', verificarToken, cambiarEstado);
module.exports = router;