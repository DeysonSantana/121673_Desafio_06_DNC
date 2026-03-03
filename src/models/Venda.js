const { DataTypes } = require('sequelize');
const db = require('../config/database');
const Cliente = require('./Cliente');

const Venda = db.define('Venda', {
    id_venda: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    id_cliente: { type: DataTypes.INTEGER },
    data_venda: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
    valor_total: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0.00 }
}, { tableName: 'vendas', timestamps: false });

Venda.belongsTo(Cliente, { foreignKey: 'id_cliente' });
module.exports = Venda;