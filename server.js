const express = require('express');
const cors = require('cors');
const app = express();
require('dotenv').config();
require('./src/db/connection');

const rutasAuth = require('./src/routes/auth');
const rutasProductos = require('./src/routes/productos');
const rutasProveedores = require('./src/routes/proveedores');
const rutasOrdenes = require('./src/routes/ordenes');
const rutasCategorias = require('./src/routes/categorias');

app.use(express.json());
app.use(cors());
app.use(express.static('public'));
app.use('/api/auth', rutasAuth);
app.use('/api/productos', rutasProductos);
app.use('/api/proveedores', rutasProveedores);
app.use('/api/ordenes', rutasOrdenes);
app.use('/api/categorias', rutasCategorias);

app.listen(process.env.PORT, () => {
  console.log(`🚀 Servidor en http://localhost:${process.env.PORT}`);
});