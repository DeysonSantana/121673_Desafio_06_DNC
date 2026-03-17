# DNCommerce - Gerenciamento de Estoque e Vendas 🚀

Este projeto é uma solução de back-end robusta desenvolvida para a **DNCommerce**, focada em um sistema de gerenciamento de estoque e pedidos para produtos de beleza. Esta versão foi totalmente refatorada para garantir a integração real entre a API e a modelagem de dados via Sequelize, operando sobre um banco de dados relacional sem o uso de dados simulados.

> **Status do Projeto:** Finalizado (Desafio 06 - Versão Refatorada para Reentrega)

---

## 📊 Modelagem de Dados (MER)

A estrutura do banco de dados foi desenhada para garantir a integridade referencial e o controle rigoroso de fluxo (Pedido -> Venda -> Estoque).

![Diagrama do Banco de Dados](mer_diagrama.png) 

### Entidades principais:
* **Clientes:** Cadastro de compradores e seus dados básicos.
* **Produtos:** Gerenciamento do catálogo de itens de beleza.
* **Estoque:** Controle de saldo físico vinculado de forma única (1:1) ao produto.
* **Pedidos:** Registro da intenção de compra e status (Pendente/Finalizado), atendendo ao requisito de separação de entidades do desafio.
* **Vendas:** Registro da concretização financeira da transação vinculada a um pedido.
* **Itens_Venda:** Tabela intermediária que permite múltiplos produtos por venda (N:N), preservando o preço histórico no momento da compra.

---

## 🛠️ Tecnologias Utilizadas

* **Node.js**: Ambiente de execução javascript.
* **Express**: Framework para construção de rotas e middlewares.
* **Sequelize**: ORM para manipulação do banco de dados através de objetos JavaScript.
* **SQLite**: Banco de dados relacional para persistência local rápida e eficiente.

---

## 🛣️ Arquitetura da API (Endpoints)

| Método | Rota | Descrição | Status Code |
| :--- | :--- | :--- | :--- |
| `POST` | `/produtos` | Cadastra um produto e inicializa seu estoque no banco real. | 201 Created |
| `GET` | `/produtos` | Lista todos os produtos consultando a tabela do banco. | 200 OK |
| `POST` | `/vendas` | Gera um Pedido, registra a Venda e abate o estoque real via transação. | 201 Created |

---

## 🚀 Como Executar o Projeto

1. **Clone o repositório:**
   ```bash
   git clone [https://github.com/DeysonSantana/121673_Desafio_06_DNC.git](https://github.com/DeysonSantana/121673_Desafio_06_DNC.git)