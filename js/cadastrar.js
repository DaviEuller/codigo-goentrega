// ================= VARIÁVEIS GLOBAIS =================
let codigoGerado = null;
let telefoneGlobal = null;

// ================= FUNÇÕES AUXILIARES =================
function gerarCodigo() {
    return Math.floor(100000 + Math.random() * 900000).toString();
}

function limparTelefone(telefone) {
    return telefone.replace(/\D/g, '');
}



// ================= POPUP + ENVIO DO CÓDIGO =================
async function mostrarPopupVerificacao() {
    try {
        codigoGerado = gerarCodigo();

        await fetch("http://localhost:3000/wpp/enviar-codigo", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                telefone: telefoneGlobal,
                codigo: codigoGerado
            })
        });

        const popup = document.querySelector(".pop-up");

        popup.innerHTML = `
        <div class="overlay-content">
            <div style="text-align: center; margin-bottom: 24px;">
                <div style="width: 80px; height: 80px; background: linear-gradient(135deg, #22c55e, #16a34a); border-radius: 50%; margin: 0 auto 20px; display: flex; align-items: center; justify-content: center;">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3">
                        <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                </div>
                <h2 style="font-size: 28px; font-weight: 800; color: #1f2937; margin-bottom: 12px;">Verificação Necessária</h2>
                <p style="font-size: 15px; color: #6b7280; line-height: 1.6;">
                    Enviamos um código de verificação para<br>
                    <strong style="color: #22c55e;">${telefoneGlobal}</strong>
                </p>
            </div>

            <div style="margin-bottom: 24px;">
                <label style="display: block; font-size: 14px; font-weight: 700; color: #1f2937; margin-bottom: 8px; text-align: center;">
                    CÓDIGO DE VERIFICAÇÃO
                </label>
                <input 
                    type="text" 
                    id="codigo_verificacao" 
                    maxlength="6"
                    placeholder="000000"
                    style="width: 100%; height: 56px; border-radius: 8px; border: 2px solid #d1d5db; padding: 0 16px; font-size: 24px; font-weight: 700; text-align: center; letter-spacing: 8px; font-family: 'Montserrat', monospace; transition: all 0.3s ease;"
                    oninput="this.value = this.value.replace(/[^0-9]/g, '')"
                >
            </div>

            <div style="display: flex; gap: 12px; margin-bottom: 16px;">
                <button 
                    id="btn_verificar" 
                    style="flex: 1; height: 50px; background: linear-gradient(135deg, #22c55e, #16a34a); color: white; font-size: 16px; font-weight: 800; border: none; border-radius: 8px; cursor: pointer; transition: all 0.3s ease; box-shadow: 0 4px 12px rgba(34, 197, 94, 0.3);"
                    onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 6px 16px rgba(34, 197, 94, 0.4)'"
                    onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='0 4px 12px rgba(34, 197, 94, 0.3)'"
                >
                    VERIFICAR
                </button>
                <button 
                    id="btn_cancelar" 
                    style="flex: 1; height: 50px; background: white; color: #6b7280; font-size: 16px; font-weight: 700; border: 2px solid #d1d5db; border-radius: 8px; cursor: pointer; transition: all 0.3s ease;"
                    onmouseover="this.style.borderColor='#9ca3af'; this.style.color='#1f2937'"
                    onmouseout="this.style.borderColor='#d1d5db'; this.style.color='#6b7280'"
                >
                    CANCELAR
                </button>
            </div>

            <div style="text-align: center;">
                <button 
                    id="btn_reenviar" 
                    style="background: none; border: none; color: #22c55e; font-size: 14px; font-weight: 700; cursor: pointer; text-decoration: underline; transition: color 0.3s ease;"
                    onmouseover="this.style.color='#16a34a'"
                    onmouseout="this.style.color='#22c55e'"
                >
                    Reenviar código
                </button>
            </div>
        </div>
    `;

        popup.style.display = "flex";

        document.getElementById("btn_verificar").addEventListener("click", verificarCodigo);
        document.getElementById("btn_cancelar").addEventListener("click", fecharPopup);
        document.getElementById("btn_reenviar").addEventListener("click", reenviarCodigo);

    } catch (error) {
        console.error(error);
        alert("Erro ao enviar código");
    }
}

// ================= VERIFICAR CÓDIGO =================
function verificarCodigo() {
    const digitado = document.getElementById("codigo_verificacao").value;

    if (digitado.length !== 6) {
        alert("Digite os 6 dígitos");
        return;
    }

    if (digitado !== codigoGerado) {
        alert("Código inválido");
        return;
    }

    alert("✅ Código verificado com sucesso!");
    fecharPopup();
    window.location.href = "login.html";
}


// ================= CADASTRO =================
async function cadastrarCliente() {
    try {
        const nome = document.getElementById("nome").value;
        let telefone = document.getElementById("telefone").value;
        const senha = document.getElementById("senha").value;
        const num_casa = document.getElementById("ndc").value;
        const tipo = document.getElementById("tdc").value;
        const cep = document.getElementById("cep").value;

        telefone = limparTelefone(telefone);

        if (!nome || !telefone || !senha || !num_casa || !tipo || !cep) {
            alert("Preencha todos os campos!");
            return;
        }

        await fetch("http://localhost:3000/usuarios/", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                nome,
                Telefone: telefone,
                senha,
                num_Casa: num_casa,
                tipo,
                cep
            })
        });

        telefoneGlobal = telefone;
        mostrarPopupVerificacao();

    } catch (error) {
        console.error(error);
        alert("Erro ao cadastrar");
    }
}

// ================= REENVIAR CÓDIGO =================
async function reenviarCodigo() {
    try {
        codigoGerado = gerarCodigo();

        await fetch("http://localhost:3000/wpp/enviar-codigo", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                telefone: telefoneGlobal,
                codigo: codigoGerado
            })
        });

        alert("Código reenviado!");

    } catch (error) {
        console.error(error);
        alert("Erro ao reenviar código");
    }
}

// ================= FECHAR POPUP =================
function fecharPopup() {
    const popup = document.querySelector(".pop-up");
    popup.style.display = "none";
    popup.innerHTML = "";
    codigoGerado = null;
}

// ================= EVENTOS =================
document.getElementById("btn_cadastrar").addEventListener("click", (e) => {
    e.preventDefault();
    cadastrarCliente();
});

// Fecha popup clicando fora
document.addEventListener("click", (e) => {
    const popup = document.querySelector(".pop-up");
    if (e.target === popup) {
        fecharPopup();
    }
});
