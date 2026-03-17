const Venda = require('../models/Venda');
const Pedido = require('../models/Pedido');
const ItemVenda = require('../models/ItemVenda');
const Estoque = require('../models/Estoque');
const db = require('../config/database');

exports.registrarVenda = async (req, res) => {
    const t = await db.transaction(); // Garante que se um passo falhar, nada é salvo

    try {
        const { id_cliente, itens } = req.body;

        // 1. Cria o Pedido primeiro (Atendendo ao feedback)
        const novoPedido = await Pedido.create({ id_cliente, status_pedido: 'Finalizado' }, { transaction: t });

        // 2. Cria a Venda vinculada ao Pedido (opcional) ou Cliente
        const novaVenda = await Venda.create({ id_cliente, valor_total: 0 }, { transaction: t });

        let totalVenda = 0;

        for (const item of itens) {
            const estoque = await Estoque.findOne({ where: { id_produto: item.id_produto } });

            if (!estoque || estoque.quantidade_atual < item.quantidade) {
                throw new Error(`Produto ${item.id_produto} sem estoque suficiente.`);
            }

            // Atualiza Estoque Real
            await estoque.update({ 
                quantidade_atual: estoque.quantidade_atual - item.quantidade 
            }, { transaction: t });

            // Registra item da venda
            await ItemVenda.create({
                id_venda: novaVenda.id_venda,
                id_produto: item.id_produto,
                quantidade: item.quantidade,
                preco_momento: item.preco // Em um sistema real, buscaríamos do Model Produto
            }, { transaction: t });

            totalVenda += (item.preco * item.quantidade);
        }

        await novaVenda.update({ valor_total: totalVenda }, { transaction: t });
        
        await t.commit();
        return res.status(201).json({ mensagem: "Venda e Pedido registrados!", venda: novaVenda });

    } catch (error) {
        await t.rollback();
        return res.status(400).json({ erro: error.message });
    }
};