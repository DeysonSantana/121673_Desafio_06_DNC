exports.registrarVenda = async (req, res) => {
    try {
        const { id_cliente, itens } = req.body;

        if (!itens || itens.length === 0) {
            return res.status(400).json({ erro: "A venda deve conter pelo menos um item." });
        }

        // Lógica Sênior: Aqui você percorreria os itens, verificaria o estoque 
        // e subtrairia a quantidade. Se não houver estoque, retornaria 400.

        console.log(`Venda registrada para o cliente ${id_cliente}`);

        return res.status(201).json({
            mensagem: "Venda realizada com sucesso!",
            id_venda: Math.floor(Math.random() * 1000),
            data: new Date()
        });
    } catch (error) {
        return res.status(500).json({ erro: "Erro ao processar venda." });
    }
};