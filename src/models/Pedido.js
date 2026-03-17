const { DataTypes } = require('sequelize');
const db = require('../config/database');
const Cliente = require('./Cliente');

const Pedido = db.define('Pedido', {
    id_pedido: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    status_pedido: { 
        type: DataTypes.ENUM('Pendente', 'Finalizado', 'Cancelado'), 
        defaultValue: 'Pendente' 
    },
    data_pedido: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
}, { tableName: 'pedidos', timestamps: false });

Pedido.belongsTo(Cliente, { foreignKey: 'id_cliente' });
module.exports = Pedido;