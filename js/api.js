
const API_URL = "https://NOME-DO-SERVICO.onrender.com";

async function apiFetch(rota, metodo = "GET", dados = null) {

    const headers = {
        "Accept": "application/json"
    };

    if (dados !== null) {
        headers["Content-Type"] = "application/json";
    }

    const config = {
        method: metodo,
        headers,
        credentials: "include"
    };

    if (dados !== null) {
        config.body = JSON.stringify(dados);
    }

    let resposta;

    try {
        resposta = await fetch(`${API_URL}${rota}`, config);
    } catch {
        throw new Error("Não foi possível conectar ao servidor.");
    }

    const texto = await resposta.text();

    let resultado;

    try {
        resultado = texto ? JSON.parse(texto) : {};
    } catch {
        throw new Error("Resposta inválida da API.");
    }

    if (!resposta.ok) {

        if (
            resposta.status === 401 &&
            !window.location.pathname.endsWith("login.html")
        ) {
            window.location.href = "login.html";
        }

        throw new Error(
            resultado.erro || "Erro na requisição."
        );
    }

    return resultado;
}

function escaparHTML(valor) {

    return String(valor ?? "").replace(/[&<>"']/g, caractere => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[caractere]);

}

function formatarDinheiro(valor) {

    return Number(valor || 0).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

}

function mostrarMensagem(texto, erro = false) {

    const elemento = document.getElementById("mensagem");

    if (!elemento) return;

    elemento.textContent = texto;
    elemento.style.color = erro ? "red" : "green";

}
