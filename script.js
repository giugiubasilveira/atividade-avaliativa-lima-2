const API_URL = "http://localhost:3000";

const btnCadastrar = document.getElementById('btnCadastrar');
const btnCancelar = document.getElementById('btnCancelar');
const modal = document.getElementById('modalCadastro');
const formProduto = document.getElementById('formProduto');
const listaProdutos = document.getElementById('listarProdutos');
const mensagemVazia = document.getElementById('mensagemVazia');

let idEditando = null;

if (btnCadastrar && modal) {
    btnCadastrar.addEventListener("click", () => {
        idEditando = null;
        formProduto.reset();
        modal.showModal();
    });
}

if (btnCancelar && modal) {
    btnCancelar.addEventListener("click", () => {
        modal.close();
    });
}

if (modal && formProduto) {
    modal.addEventListener("close", () => {
        idEditando = null;
        formProduto.reset();
    });
}

// Carregando as informações do BD (GET)
async function carregarProdutos() {
    try {
        const resposta = await fetch(API_URL + '/listar');
        const produtos = await resposta.json();

        listaProdutos.innerHTML = "";

        if (produtos.length === 0) {
            mensagemVazia.hidden = false;
            listaProdutos.appendChild(mensagemVazia);
            return;
        }
        mensagemVazia.hidden = true;

        produtos.forEach(produto => {
            criarCard(
                produto.nome,
                produto.categoria,
                produto.descricao,
                produto.marca,
                produto.quantidade,
                produto.imagem_url,
                Number(produto.preco),
                produto.id
            );
        });
    } catch (erro) {
        console.error("Erro ao carregar produtos:", erro);
        alert("Não foi possível conectar ao servidor");
    }
}

// Escolhe o que o submit vai fazer
if (formProduto) {
    formProduto.addEventListener("submit", async (evento) => {
        evento.preventDefault();
        if (idEditando) {
            await atualizarProduto(idEditando);
        } else {
            await cadastrarProduto();
        }
    });
}

// Cadastrar novo produto (POST)
async function cadastrarProduto() {
    const novoProduto = {
        nome: document.getElementById("nome").value.trim(),
        categoria: document.getElementById("categoria").value.trim(),
        descricao: document.getElementById("descricao").value.trim(),
        marca: document.getElementById("marca").value.trim(),
        quantidade: Number(document.getElementById("quantidade").value.trim()),
        imagem_url: document.getElementById("imagem_url").value.trim(),
        preco: Number(document.getElementById("preco").value.trim())
    };

    try {
        const resposta = await fetch(API_URL + '/cadastrar', {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(novoProduto)
        });

        if (resposta.ok) {
            modal.close();
            carregarProdutos();
        } else {
            alert("Erro ao salvar produto. Verificar database");
        }
    } catch (erro) {
        console.error("Erro na requisição:", erro);
        alert("Erro de conexão com o servidor");
    }
}

// Atualizar produto (PUT)
async function atualizarProduto(id) {
    const produtoAtualizado = {
        nome: document.getElementById("nome").value.trim(),
        categoria: document.getElementById("categoria").value.trim(),
        descricao: document.getElementById("descricao").value.trim(),
        marca: document.getElementById("marca").value.trim(),
        quantidade: Number(document.getElementById("quantidade").value.trim()),
        imagem_url: document.getElementById("imagem_url").value.trim(),
        preco: Number(document.getElementById("preco").value.trim())
    };

    try {
        const resposta = await fetch(API_URL + '/atualizar/' + id, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(produtoAtualizado)
        });

        if (resposta.ok) {
            modal.close();
            carregarProdutos();
        } else {
            alert("Erro ao atualizar produto. Verificar BD");
        }
    } catch (erro) {
        console.error("Erro na requisição:", erro);
        alert("Erro de conexão com o servidor");
    }
}

// Deletar produto (DELETE)
async function deletarProduto(id) {
    try {
        const resposta = await fetch(API_URL + '/deletar/' + id, {
            method: "DELETE"
        });

        if (resposta.ok) {
            carregarProdutos();
        } else {
            alert("Erro ao deletar produto");
        }
    } catch (erro) {
        console.error("Erro na requisição:", erro);
        alert("Erro de conexão com o servidor");
    }
}

// Criar card na tela
function criarCard(nome, categoria, descricao, marca, quantidade, imagem, preco, id) {
    const card = document.createElement("article");
    card.classList.add("card-produto");

    const capa = document.createElement("div");
    capa.classList.add("capa");

    const imagemCapa = document.createElement("img");
    imagemCapa.src = imagem;
    capa.appendChild(imagemCapa);

    const info = document.createElement("div");
    info.classList.add("info-produto");

    const pNome = document.createElement("h3");
    pNome.textContent = nome;

    const pCategoria = document.createElement("p");
    pCategoria.textContent = "Categoria: " + categoria;

    const pDescricao = document.createElement("p");
    pDescricao.textContent = "Descrição: " + descricao;

    const pMarca = document.createElement("p");
    pMarca.textContent = "Marca: " + marca;

    const pQuantidade = document.createElement("p");
    pQuantidade.textContent = "Quantidade: " + quantidade;

    const valor = document.createElement("strong");
    valor.classList.add("preco");
    valor.textContent = preco.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

    const acoesCard = document.createElement("div");
    acoesCard.classList.add("acoes-card");

    // Editar
    const btnEditar = document.createElement("button");
    btnEditar.type = "button";
    btnEditar.classList.add("btn-editar");
    btnEditar.textContent = "Editar";

    btnEditar.addEventListener("click", () => {
        idEditando = id;
        if (document.getElementById("nome")) document.getElementById("nome").value = nome || "";
        if (document.getElementById("categoria")) document.getElementById("categoria").value = categoria || "";
        if (document.getElementById("descricao")) document.getElementById("descricao").value = descricao || "";
        if (document.getElementById("marca")) document.getElementById("marca").value = marca || "";
        if (document.getElementById("quantidade")) document.getElementById("quantidade").value = quantidade ?? "";
        if (document.getElementById("imagem_url")) document.getElementById("imagem_url").value = imagem || "";
        if (document.getElementById("preco")) document.getElementById("preco").value = preco || "";
        modal.showModal();
    });

    // Excluir
    const btnExcluir = document.createElement("button");
    btnExcluir.type = "button";
    btnExcluir.classList.add("btn-excluir");
    btnExcluir.textContent = "Excluir";
    btnExcluir.addEventListener("click", () => deletarProduto(id));

    acoesCard.append(btnEditar, btnExcluir);
    info.append(pNome, pCategoria, pDescricao, pMarca, pQuantidade, valor, acoesCard);
    card.append(capa, info);
    listaProdutos.append(card);
}

carregarProdutos();
