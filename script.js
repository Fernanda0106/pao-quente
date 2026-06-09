function adicionarPedido() {

    const nome = document.getElementById("nome").value.trim();
    const telefone = document.getElementById("telefone").value.trim();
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

    const tabela = document.getElementById("listaPedidos");

    const novaLinha = `
        <tr>
            <td>${nome}</td>
            <td>${telefone}</td>
            <td>${produto}</td>
            <td>${quantidade}</td>
            <td>${data}</td>
        </tr>
    `;

    tabela.innerHTML += novaLinha;

    document.getElementById("nome").value = "";
    document.getElementById("telefone").value = "";
    document.getElementById("data").value = "";
    document.getElementById("produto").value = "";
    document.getElementById("quantidade").value = "";
}