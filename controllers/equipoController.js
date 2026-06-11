const Equipo = require('../models/equipo');

// Función para obtener todos los equipos
const obtenerEquipos = async (req, res) => {
  try {
    // Sequelize busca todos los registros en la tabla
    const equipos = await Equipo.findAll();
    
    // Respondemos con un estado 200 (OK) y la lista de equipos en JSON
    res.status(200).json(equipos);
  } catch (error) {
    // Si algo falla, respondemos con error 500 (Error del servidor)
    res.status(500).json({ 
      mensaje: 'Hubo un error al obtener los equipos', 
      error: error.message 
    });
  }
};

// Exportamos la función para usarla en las rutas
module.exports = {
  obtenerEquipos
};