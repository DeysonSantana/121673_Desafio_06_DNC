const express = require('express');
const router = express.Router();

// Importamos o controller de vendas que criamos anteriormente
const vendaController = require('../controllers/vendaController');

/**
 * @route POST /vendas
 * @desc  Registra uma nova venda e atualiza o estoque
 * @access Public
 */
router.post('/', vendaController.registrarVenda);


module.exports = router;