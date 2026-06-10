// PRODUTOS PADRÃO

const produtosPadrao = [
    {
        nome: "Pão Francês",
        preco: 1.00,
        imagem: "imagens/pao-frances.jpg"
    },
    {
        nome: "Pão Integral",
        preco: 1.50,
        imagem: "imagens/pao-integral.jpg"
    },
    {
        nome: "Bolo de Chocolate",
        preco: 35.00,
        imagem: "imagens/bolo-chocolate.jpg"
    },
    {
        nome: "Bolo de Cenoura",
        preco: 30.00,
        imagem: "imagens/bolo-cenoura.jpg"
    }
];

const produtosSalvos =
    JSON.parse(localStorage.getItem("produtos"));

if (!produtosSalvos || produtosSalvos.length === 0) {

    localStorage.setItem(
        "produtos",
        JSON.stringify(produtosPadrao)
    );



}

// ======================
// PEDIDOS
// ======================

function carregarPedidos() {

    const pedidos =
        JSON.parse(localStorage.getItem("pedidos")) || [];

    const tabela =
        document.getElementById("listaPedidos");

    tabela.innerHTML = "";

    pedidos.forEach((pedido, indice) => {

        tabela.innerHTML += `
            <tr>

                <td>${pedido.nome}</td>
                <td>${pedido.telefone}</td>
                <td>${pedido.produto}</td>
                <td>${pedido.quantidade}</td>
                <td>${pedido.data}</td>

                <td>

                    <select
                        onchange="alterarStatus(${indice}, this.value)"
                    >

                        <option ${pedido.status === "Pendente" ? "selected" : ""}>
                            Pendente
                        </option>

                        <option ${pedido.status === "Em Produção" ? "selected" : ""}>
                            Em Produção
                        </option>

                        <option ${pedido.status === "Pronto para Retirada" ? "selected" : ""}>
                            Pronto para Retirada
                        </option>

                    </select>

                </td>

                <td>

                    <button onclick="excluirPedido(${indice})">
                        Excluir
                    </button>

                </td>

            </tr>
        `;
    });

}

function alterarStatus(indice, novoStatus) {

    const pedidos =
        JSON.parse(localStorage.getItem("pedidos")) || [];

    pedidos[indice].status = novoStatus;

    localStorage.setItem(
        "pedidos",
        JSON.stringify(pedidos)
    );

    carregarPedidos();
}

function excluirPedido(indice) {

    if (!confirm("Deseja realmente excluir este pedido?")) {
        return;
    }

    const pedidos =
        JSON.parse(localStorage.getItem("pedidos")) || [];

    pedidos.splice(indice, 1);

    localStorage.setItem(
        "pedidos",
        JSON.stringify(pedidos)
    );

    carregarPedidos();
}

// ======================
// PRODUTOS
// ======================

function carregarProdutos() {

    const produtos =
        JSON.parse(localStorage.getItem("produtos")) || [];

    const tabela =
        document.getElementById("listaProdutos");

    tabela.innerHTML = "";

    produtos.forEach((produto, indice) => {

        tabela.innerHTML += `
            <tr>

                <td>
                    <img
                        src="${produto.imagem}"
                        width="80"
                    >
                </td>

                <td>${produto.nome}</td>

                <td>
                    R$ ${Number(produto.preco).toFixed(2)}
                </td>

                <td>

                    <button
                        onclick="editarProduto(${indice})"
                    >
                        Editar
                    </button>

                    <button
                        onclick="excluirProduto(${indice})"
                    >
                        Excluir
                    </button>

                </td>

            </tr>
        `;
    });
}

function adicionarProduto() {

    const nome =
        document.getElementById("nomeProduto").value;

    const preco =
        document.getElementById("precoProduto").value;

    const imagem =
        document.getElementById("imagemProduto").value;

    if (
        nome === "" ||
        preco === "" ||
        imagem === ""
    ) {
        alert("Preencha todos os campos.");
        return;
    }

    const produtos =
        JSON.parse(localStorage.getItem("produtos")) || [];

    produtos.push({
        nome,
        preco,
        imagem
    });

    localStorage.setItem(
        "produtos",
        JSON.stringify(produtos)
    );

    document.getElementById("nomeProduto").value = "";
    document.getElementById("precoProduto").value = "";
    document.getElementById("imagemProduto").value = "";

    carregarProdutos();

    alert("Produto cadastrado com sucesso!");
}

function excluirProduto(indice) {

    if (!confirm("Deseja realmente excluir este produto?")) {
        return;
    }

    const produtos =
        JSON.parse(localStorage.getItem("produtos")) || [];

    produtos.splice(indice, 1);

    localStorage.setItem(
        "produtos",
        JSON.stringify(produtos)
    );

    carregarProdutos();
}

function editarProduto(indice) {

    const produtos =
        JSON.parse(localStorage.getItem("produtos")) || [];

    const novoNome =
        prompt(
            "Novo nome:",
            produtos[indice].nome
        );

    if (novoNome === null) return;

    const novoPreco =
        prompt(
            "Novo preço:",
            produtos[indice].preco
        );

    if (novoPreco === null) return;

    const novaImagem =
        prompt(
            "Nova imagem:",
            produtos[indice].imagem
        );

    if (novaImagem === null) return;

    produtos[indice].nome = novoNome;
    produtos[indice].preco = novoPreco;
    produtos[indice].imagem = novaImagem;

    localStorage.setItem(
        "produtos",
        JSON.stringify(produtos)
    );

    carregarProdutos();
}
function logout() {

    window.location.href = "login.html";

}

carregarPedidos();
carregarProdutos();