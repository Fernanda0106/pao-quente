function carregarCatalogo() {

    const produtos =
        JSON.parse(localStorage.getItem("produtos")) || [];

    const catalogo =
        document.getElementById("catalogoProdutos");

    catalogo.innerHTML = "";

    produtos.forEach(produto => {

        catalogo.innerHTML += `
            <div class="produto">

                <img
                    src="${produto.imagem}"
                    alt="${produto.nome}"
                >

                <h3>${produto.nome}</h3>

                <p>
                    R$ ${Number(produto.preco).toFixed(2)}
                </p>

            </div>
        `;
    });

}

function carregarSelectProdutos() {

    const produtos =
        JSON.parse(localStorage.getItem("produtos")) || [];

    const select =
        document.getElementById("produto");

    select.innerHTML =
        '<option value="">Selecione um produto</option>';

    produtos.forEach(produto => {

        select.innerHTML += `
            <option value="${produto.nome}">
                ${produto.nome}
            </option>
        `;
    });

}

function criarPedido() {

    const nome =
        document.getElementById("nome").value;

    const telefone =
        document.getElementById("telefone").value;

    const data =
        document.getElementById("data").value;

    const produto =
        document.getElementById("produto").value;

    const quantidade =
        document.getElementById("quantidade").value;

    if (
        nome === "" ||
        telefone === "" ||
        data === "" ||
        produto === "" ||
        quantidade === ""
    ) {

        alert("Preencha todos os campos.");
        return;
    }

    const pedidos =
        JSON.parse(localStorage.getItem("pedidos")) || [];

    pedidos.push({
        nome,
        telefone,
        data,
        produto,
        quantidade,
        status: "Pendente"
    });

    localStorage.setItem(
        "pedidos",
        JSON.stringify(pedidos)
    );

    carregarPedidos();

    alert("Pedido realizado com sucesso!");

    document.getElementById("nome").value = "";
    document.getElementById("telefone").value = "";
    document.getElementById("data").value = "";
    document.getElementById("produto").value = "";
    document.getElementById("quantidade").value = "";
}

function carregarPedidos() {

    const pedidos =
        JSON.parse(localStorage.getItem("pedidos")) || [];

    const tabela =
        document.getElementById("listaPedidosCliente");

    tabela.innerHTML = "";

    pedidos.forEach(pedido => {

        tabela.innerHTML += `
            <tr>
                <td>${pedido.produto}</td>
                <td>${pedido.quantidade}</td>
                <td>${pedido.data}</td>
                <td>${pedido.status}</td>
            </tr>
        `;
    });

}
function logout() {

    window.location.href = "login.html";

}

carregarCatalogo();
carregarSelectProdutos();
carregarPedidos();