const { DataTypes } = require('sequelize');
const db = require('../config/database');
const Venda = require('./Venda');
const Produto = require('./Produto');

const ItemVenda = db.define('ItemVenda', {
    id_item: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    quantidade: { type: DataTypes.INTEGER, allowNull: false },
    preco_momento: { type: DataTypes.DECIMAL(10, 2), allowNull: false }
}, { tableName: 'itens_venda', timestamps: false });

// Configurando a relação Muitos-para-Muitos
Venda.belongsToMany(Produto, { through: ItemVenda, foreignKey: 'id_venda' });
Produto.belongsToMany(Venda, { through: ItemVenda, foreignKey: 'id_produto' });

module.exports = ItemVenda;