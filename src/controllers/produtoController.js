// Aqui simularemos o uso de um Model (substitua pela lógica do seu Banco de Dados/ORM)
exports.criarProduto = async (req, res) => {
    try {
        const { nome_produto, preco_unitario, categoria } = req.body;

        // Validação básica (Critério de Resposta da API)
        if (!nome_produto || !preco_unitario) {
            return res.status(400).json({ erro: "Nome e preço são obrigatórios." });
        }

        // Simulação de salvamento
        const novoProduto = { id: Math.floor(Math.random() * 100), nome_produto, preco_unitario, categoria };

        return res.status(201).json(novoProduto);
    } catch (error) {
        return res.status(500).json({ erro: "Erro interno ao cadastrar produto." });
    }
};

exports.listarProdutos = (req, res) => {
    // Simulação de retorno de banco de dados
    const produtos = [
        { id: 1, nome_produto: "Batom", preco_unitario: 25.90 },
        { id: 2, nome_produto: "Base Facial", preco_unitario: 45.00 }
    ];
    res.status(200).json(produtos);
};