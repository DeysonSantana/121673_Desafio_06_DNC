// src/models/Produto.js
const { DataTypes } = require('sequelize');
const db = require('../config/database');

const Produto = db.define('Produto', {
    id_produto: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    nome_produto: { type: DataTypes.STRING, allowNull: false },
    preco_unitario: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    categoria: { type: DataTypes.STRING }
}, { tableName: 'produtos' });

module.exports = Produto;