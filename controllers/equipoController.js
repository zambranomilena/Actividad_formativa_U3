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
// 2. Traer un equipo por ID (Con la estructura if/else de tu profesor)
const obtenerEquipoPorId = async (req, res) => {
  try {
    const { id } = req.params;
    const equipo = await Equipo.findByPk(id);

    if (equipo) {
      // SI encuentra el equipo, responde con éxito
      res.status(200).json(equipo);
    } else {
      // SI NO lo encuentra (else), responde con el error 404
      res.status(404).json({ mensaje: 'Equipo no encontrado' });
    }
    
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al buscar el equipo', error: error.message });
  }
};
// Exportamos la función para usarla en las rutas
module.exports = {
  obtenerEquipos,
  obtenerEquipoPorId
};