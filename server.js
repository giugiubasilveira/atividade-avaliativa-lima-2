const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

// Configuração conexão BD
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "db_geekstore"
});

db.connect((erro) => {
    if (erro) {
        console.error("Erro ao conectar o mysql:", erro);
    } else {
        console.log("Conectado ao BD com sucesso!");
    }
});

// Listar Produtos (vírgula adicionada entre quantidade e imagem_url)
const mostrarProduto = (req, res) => {
    const sql = "SELECT id, nome, categoria, descricao, marca, quantidade, imagem_url, preco, condicao, destaque, data_lancamento FROM produtos";

    db.query(sql, (erro, resultados) => {
        if (erro) {
            console.error(erro);
            return res.status(500).send("Erro ao consultar o BD");
        }
        res.send(resultados);
    });
};

// Cadastrar Produto (corrigido 'quantidade', 'imagem_url' e 'condicao')
const novoProduto = (req, res) => {
    const { nome, categoria, descricao, marca, quantidade, imagem_url, preco, condicao, destaque, data_lancamento } = req.body;

    if (nome && categoria && descricao && marca && quantidade !== undefined && imagem_url && preco !== undefined) {
        const sql = "INSERT INTO produtos (nome, categoria, descricao, marca, quantidade, imagem_url, preco, condicao, destaque, data_lancamento) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
        const valores = [
            nome,
            categoria,
            descricao,
            marca,
            quantidade,
            imagem_url,
            preco,
            condicao || "Novo",
            destaque || 0,
            data_lancamento || null
        ];

        db.query(sql, valores, (erro, resultado) => {
            if (erro) {
                console.error(erro);
                return res.status(500).send("Erro ao inserir produto");
            }
            res.send("Produto cadastrado com sucesso");
        });
    } else {
        res.status(400).send("Erro: Preencha todos os campos");
    }
};

// Alterar Produto
const atualizarProdutos = (req, res) => {
    const { id } = req.params;
    const { nome, categoria, descricao, marca, quantidade, imagem_url, preco, condicao, destaque, data_lancamento } = req.body;

    if (nome && categoria && descricao && marca && quantidade !== undefined && imagem_url && preco !== undefined) {
        const sql = "UPDATE produtos SET nome = ?, categoria = ?, descricao = ?, marca = ?, quantidade = ?, imagem_url = ?, preco = ?, condicao = ?, destaque = ?, data_lancamento = ? WHERE id = ?";
        const valores = [
            nome,
            categoria,
            descricao,
            marca,
            quantidade,
            imagem_url,
            preco,
            condicao || "Novo",
            destaque || 0,
            data_lancamento || null,
            id
        ];

        db.query(sql, valores, (erro, resultado) => {
            if (erro) {
                console.error(erro);
                return res.status(500).send("Erro ao atualizar produto");
            }
            res.send("Produto atualizado com sucesso");
        });
    } else {
        res.status(400).send("Erro: Preencha todos os campos");
    }
};

// Deletar Produto
const deletarProduto = (req, res) => {
    const { id } = req.params;
    const sql = "DELETE FROM produtos WHERE id = ?";

    db.query(sql, [id], (erro, resultado) => {
        if (erro) {
            console.error(erro);
            return res.status(500).send("Erro ao deletar produto");
        }
        res.send("Produto deletado com sucesso");
    });
};

// Middlewares
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const porta = 3000;

// Rotas
app.get("/listar", mostrarProduto);
app.post("/cadastrar", novoProduto);
app.put("/atualizar/:id", atualizarProdutos);
app.delete("/deletar/:id", deletarProduto);

app.listen(porta, () => {
    console.log(`Servidor funcionando porta ${porta}`);
});
