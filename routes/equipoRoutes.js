const express = require('express');
const router = express.Router();
const equipoController = require('../controllers/equipoController');

// Definimos la ruta GET para traer todos los equipos
router.get('/', equipoController.obtenerEquipos);

module.exports = router;