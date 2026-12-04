const express = require('express');
const verificarToken = require('../middlewares/auth');
const {
  obtenerProductos,
  obtenerProducto,
  crearProducto,
  actualizarProducto,
  eliminarProducto
} = require('../controllers/ProductoController');

const router = express.Router();

// Rutas públicas (no necesitan token)
router.get('/', obtenerProductos);
router.get('/:id', obtenerProducto);

// Rutas protegidas (necesitan token)
router.post('/', verificarToken, crearProducto);
router.put('/:id', verificarToken, actualizarProducto);
router.delete('/:id', verificarToken, eliminarProducto);

module.exports = router;