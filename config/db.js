const { Sequelize } = require('sequelize');

module.exports = new Sequelize('vehiculos', 'root', '', {
  host: 'localhost',
  dialect: 'mysql'
});