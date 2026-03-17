const Produto = require('../models/Produto');
const Estoque = require('../models/Estoque');

exports.criarProduto = async (req, res) => {
    try {
        const { nome_produto, preco_unitario, categoria, quantidade_inicial } = req.body;

        // Cria o produto no banco
        const novoProduto = await Produto.create({ 
            nome_produto, 
            preco_unitario, 
            categoria 
        });

        // Integração Automática: Cria o registro de estoque para esse produto
        await Estoque.create({
            id_produto: novoProduto.id_produto,
            quantidade_atual: quantidade_inicial || 0
        });

        return res.status(201).json(novoProduto);
    } catch (error) {
        return res.status(400).json({ erro: "Erro ao criar produto: " + error.message });
    }
};

exports.listarProdutos = async (req, res) => {
    try {
        const produtos = await Produto.findAll({ include: Estoque });
        return res.status(200).json(produtos);
    } catch (error) {
        return res.status(500).json({ erro: error.message });
    }
};