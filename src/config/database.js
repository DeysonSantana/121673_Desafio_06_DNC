const { Sequelize } = require('sequelize');

// Configuração para SQLite (gera um arquivo chamado database.sqlite na raiz)
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './database.sqlite',
  logging: false // Para não sujar o console com comandos SQL
});

module.exports = sequelize;