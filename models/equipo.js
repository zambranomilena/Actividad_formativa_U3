const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Equipo = sequelize.define('Equipo', {
  nombre: {
    type: DataTypes.STRING,
    allowNull: false
  },
  ciudad: {
    type: DataTypes.STRING,
    allowNull: false
  },
  pais: {
    type: DataTypes.STRING,
    allowNull: false
  },
  estadio: {
    type: DataTypes.STRING,
    allowNull: false
  },
  anioFundacion: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
}, {
  tableName: 'equipos',
  timestamps: true       
});

module.exports = Equipo;