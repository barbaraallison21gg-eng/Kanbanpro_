const { DataTypes } = require('sequelize');
const sequelize = require('../config/db'); // Archivo de conexión

const Usuario = sequelize.define('Usuario', {
  nombre: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, unique: true, isEmail: true }
});

module.exports = Usuario;