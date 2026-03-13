const express = require('express');
const router = express.Router();
const { getCategorias } = require('../controllers/categoriasController');
const { verificarToken } = require('../middleware/authMiddleware');

router.get('/', verificarToken, getCategorias);

module.exports = router;