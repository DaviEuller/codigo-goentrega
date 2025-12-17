async function Login() {
    const telefone = document.getElementById("email").value;
    const senha = document.getElementById("password").value;

    fetch(`http://localhost:3000/usuarios/login/${telefone}/${senha}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        },
    })
    .then(response => response.json())
    .then(data => {
        console.log(data);
        if (!data || data.length === 0){
            alert("usuario não encontrado");
            return;
        }

        // Salvar o usuário no localStorage
        localStorage.setItem("usuario", JSON.stringify(data));

        alert("Login realizado com sucesso!");
    })
    .catch(err => {
        console.error("Erro ao fazer login:", err);
        alert("Erro no login!");
    });
}

const btn = document.getElementById("btn-login");

btn.onclick = (e) => {
    e.preventDefault();
    Login();
};

