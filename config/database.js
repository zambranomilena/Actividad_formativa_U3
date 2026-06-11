const { Sequelize } = require('sequelize');
require('dotenv').config();

// Creamos la conexión usando las variables del archivo .env
const sequelize = new Sequelize(
 'equipos-futbol', // Nombre de tu base de datos
  'root',           // Usuario por defecto de XAMPP
  '',
  {
    host: process.env.DB_HOST,
    dialect: 'mysql',
    logging: false, // Para limpiar la consola
  }
);

module.exports = sequelize;