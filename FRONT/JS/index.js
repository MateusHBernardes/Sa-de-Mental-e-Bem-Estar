function validarLogin(event) {
    event.preventDefault(); // Impede o envio automático

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const mensageError = document.getElementById("mensageError");

    // Credenciais de exemplo

    const emailCorrect = "adm@adm.com";
    const passwordCorrect = "adm";

    // Validação

    if (email === "" || password === "") {
        mensageError.textContent = "Por favor, preencha todos os campos.";
        return;
    }

    // Verificação das credenciais

    if (email === emailCorrect && password === passwordCorrect) {
        window.location.href = "home.html"; // Redireciona para a página home
    } else {
        mensageError.textContent = "E-mail ou senha incorretos.";
    }
}