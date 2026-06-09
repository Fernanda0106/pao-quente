function login() {

    const usuario = document.getElementById("usuario").value;
    const senha = document.getElementById("senha").value;

    if(usuario === "admin" && senha === "123"){

        localStorage.setItem("tipoUsuario", "admin");

        window.location.href = "admin.html";
        return;
    }

    if(usuario === "cliente" && senha === "123"){

        localStorage.setItem("tipoUsuario", "cliente");

        window.location.href = "cliente.html";
        return;
    }

    alert("Usuário ou senha inválidos.");
}