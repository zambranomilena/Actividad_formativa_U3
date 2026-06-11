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
// 3. Crear un nuevo equipo (AGREGA ESTO AL FINAL)
const crearEquipo = async (req, res) => {
  try {
    // Extraemos los campos que vienen del cliente (cuerpo de la petición)
    const { nombre, ciudad, pais, estadio, anioFundacion } = req.body;

    // Usamos el método .create() de Sequelize para insertar en MySQL
    const nuevoEquipo = await Equipo.create({
      nombre,
      ciudad,
      pais, 
      estadio,
      anioFundacion
    });

    // Respondemos con un estado 201 (Creado con éxito) y el objeto que se guardó
    res.status(201).json(nuevoEquipo);
  } catch (error) {
    res.status(400).json({ 
      mensaje: 'Error al crear el equipo. Verifica los datos.', 
      error: error.message 
    });
  }
};
// Exportamos la función para usarla en las rutas
module.exports = {
  obtenerEquipos,
  obtenerEquipoPorId,
  crearEquipo
};