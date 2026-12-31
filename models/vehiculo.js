const { DataTypes } = require('sequelize');
const db = require('../config/db');

module.exports = db.define('vehiculo', {
  placa: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: { msg: 'Esa placa ya está registrada' },
    validate: { is: { args: /^[A-Z]{3}-\d{3,4}$/, msg: 'Placa inválida (ej. MBC-1234)' } }
  },
  marca: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: { notEmpty: { msg: 'La marca es obligatoria' } }
  },
  anio: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      isInt: { msg: 'El año debe ser entero' },
      min: { args: [1950], msg: 'Año mínimo: 1950' },
      max: { args: [2027], msg: 'Año máximo: 2027' }
    }
  }
});