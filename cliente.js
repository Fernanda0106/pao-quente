function criarPedido() {

    const nome = document.getElementById("nome").value;
    const telefone = document.getElementById("telefone").value;
    const data = document.getElementById("data").value;
    const produto = document.getElementById("produto").value;
    const quantidade = document.getElementById("quantidade").value;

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
carregarPedidos();