const express = require('express');
const db = require('./config/database'); // Conexão com o banco
const produtoRoutes = require('./routes/produtoRoutes');
const vendaRoutes = require('./routes/vendaRoutes');
const Cliente = require('./models/Cliente');
const Produto = require('./models/Produto');
const Estoque = require('./models/Estoque');
const Venda = require('./models/Venda');
const ItemVenda = require('./models/ItemVenda');

const app = express();

// Middleware para processar JSON
app.use(express.json());

// Sincronização do Banco de Dados (Sequelize)
// O force: false garante que ele não apague seus dados toda vez que reiniciar
db.sync({ force: false })
    .then(() => {
        console.log('✅ Banco de Dados SQLite conectado e sincronizado.');
    })
    .catch((err) => {
        console.error('❌ Erro ao conectar ao Banco de Dados:', err);
    });

// Definição das Rotas (Etapa 02 do Desafio)
app.use('/produtos', produtoRoutes);
app.use('/vendas', vendaRoutes);

// Rota de verificação de saúde da API
app.get('/', (req, res) => {
    res.status(200).json({ mensagem: "API DNCommerce rodando com sucesso!" });
});

// Porta do Servidor
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando na porta ${PORT}`);
    console.log(`🔗 Link local: http://localhost:${PORT}`);
});