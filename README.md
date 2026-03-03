# DNCommerce - Gerenciamento de Estoque e Vendas 🚀

Este projeto é uma solução de back-end desenvolvida para a **DNCommerce**, uma loja online de produtos de beleza. O sistema permite o cadastro de produtos, gestão de clientes e o registro de vendas com atualização automática de estoque.

> **Status do Projeto:** Finalizado (Desafio 01)

---

## 📊 Modelagem de Dados (MER)

A estrutura do banco de dados foi desenhada para garantir a integridade dos dados e o histórico de preços das vendas. Abaixo está o diagrama de Entidade-Relacionamento:

![Diagrama do Banco de Dados](./mer_diagrama.png) 
*(Dica: Salve a imagem do dbdiagram.io com o nome 'mer_diagrama.png' na mesma pasta deste arquivo)*

### Entidades principais:
* **Produtos:** Armazena informações do catálogo.
* **Estoque:** Controla a disponibilidade física (relação 1:1 com produtos).
* **Clientes:** Cadastro de compradores.
* **Vendas:** Registro do cabeçalho da transação.
* **Itens_Venda:** Tabela intermediária que permite múltiplos produtos por venda (N:N).

---

## 🛠️ Tecnologias Utilizadas

* **Node.js** (Ambiente de execução)
* **Express** (Framework para API)
* **Sequelize** (ORM para manipulação do banco de dados)
* **MySQL/SQLite** (Banco de dados relacional)

---

## 🛣️ Arquitetura da API (Endpoints)

| Método | Rota | Descrição | Status Code |
| :--- | :--- | :--- | :--- |
| `POST` | `/produtos` | Cadastra um novo produto | 201 Created |
| `GET` | `/produtos` | Lista todos os produtos | 200 OK |
| `GET` | `/produtos/:id` | Busca detalhe de um produto | 200 OK |
| `POST` | `/vendas` | Registra uma venda e abate estoque | 201 Created |

---

## 🚀 Como Executar o Projeto

1. **Clone o repositório:**
   ```bash
   git clone [https://github.com/DeysonSantana/121673_Desafio_06_DNC.git](https://github.com/DeysonSantana/121673_Desafio_06_DNC.git)