function login() {

    const usuario = document.getElementById("usuario").value;
    const senha = document.getElementById("senha").value;

    // Admin padrão
    if (usuario === "admin" && senha === "123") {

        localStorage.setItem("tipoUsuario", "admin");
        window.location.href = "admin.html";
        return;
    }

    // Cliente padrão
    if (usuario === "cliente" && senha === "123") {

        localStorage.setItem("tipoUsuario", "cliente");
        window.location.href = "cliente.html";
        return;
    }

    // Usuários cadastrados
    const usuarios =
        JSON.parse(localStorage.getItem("usuarios")) || [];

    const usuarioEncontrado = usuarios.find(u =>
        u.usuario === usuario &&
        u.senha === senha
    );

    if (usuarioEncontrado) {

        localStorage.setItem("tipoUsuario", "cliente");
        window.location.href = "cliente.html";
        return;
    }

    alert("Usuário ou senha inválidos.");
}