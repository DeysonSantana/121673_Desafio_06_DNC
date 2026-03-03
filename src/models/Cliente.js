const { DataTypes } = require('sequelize');
const db = require('../config/database');

const Cliente = db.define('Cliente', {
    id_cliente: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    nome_cliente: { type: DataTypes.STRING, allowNull: false },
    email_cliente: { type: DataTypes.STRING, unique: true },
    cpf_cliente: { type: DataTypes.STRING, unique: true }
}, { tableName: 'clientes', timestamps: false });

module.exports = Cliente;