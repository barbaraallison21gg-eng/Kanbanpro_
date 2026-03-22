const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Lista = sequelize.define('Lista', {
  nombre: {
    type: DataTypes.STRING,
    allowNull: false
  }
});

module.exports = Lista;