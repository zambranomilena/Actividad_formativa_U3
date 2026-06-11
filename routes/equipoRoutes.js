const express = require('express');
const router = express.Router();
const equipoController = require('../controllers/equipoController');

// Definimos la ruta GET para traer todos los equipos
router.get('/', equipoController.obtenerEquipos);
router.get('/:id', equipoController.obtenerEquipoPorId);
router.post('/',equipoController.crearEquipo);
module.exports = router;