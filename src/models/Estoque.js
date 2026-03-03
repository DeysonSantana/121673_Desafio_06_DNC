const { DataTypes } = require('sequelize');
const db = require('../config/database');
const Produto = require('./Produto');

const Estoque = db.define('Estoque', {
    id_estoque: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    id_produto: { 
        type: DataTypes.INTEGER, 
        references: { model: Produto, key: 'id_produto' } 
    },
    quantidade_atual: { type: DataTypes.INTEGER, defaultValue: 0 }
}, { tableName: 'estoque', timestamps: false });

// Relacionamento 1:1
Produto.hasOne(Estoque, { foreignKey: 'id_produto' });
Estoque.belongsTo(Produto, { foreignKey: 'id_produto' });

module.exports = Estoque;