document.addEventListener("DOMContentLoaded", () => {

    // Formulário de login
    const formLogin = document.getElementById("formLogin");

    if (formLogin) {

        formLogin.addEventListener("submit", async (evento) => {

            evento.preventDefault();

            const usuario = document.getElementById("usuario").value.trim();

            const senha = document.getElementById("senha").value;

            try {

                mostrarMensagem("Entrando...");

                const resultado = await apiFetch(
                    "/api/login.php",
                    "POST",
                    {
                        usuario: usuario,
                        senha: senha
                    }
                );

                if (!resultado.token) {

                    throw new Error("A API não retornou o token.");

                }

                // Guardar JWT
                localStorage.setItem("token", resultado.token);

                // Guardar dados do garçom
                localStorage.setItem(
                    "garcom",
                    JSON.stringify(resultado.garcom || {})
                );

                // Redirecionar para as mesas
                window.location.href = "mesas.html";

            } catch (erro) {

                mostrarMensagem(erro.message, true);

            }

        });

    }


    // Botão de logout
    const btnLogout = document.getElementById("btnLogout");

    if (btnLogout) {

        btnLogout.addEventListener("click", async () => {

            try {

                await apiFetch("/api/logout.php", "POST");

            } catch (erro) {

                console.error(erro.message);

            } finally {

                localStorage.removeItem("token");

                localStorage.removeItem("garcom");

                window.location.href = "login.html";

            }

        });

    }


    // Verificar autenticação das páginas protegidas
    const paginasProtegidas = [

        "mesas.html",
        "produtos.html",
        "comandas.html",
        "pedidos.html"

    ];

    const paginaAtual = window.location.pathname.split("/").pop();

    if (paginasProtegidas.includes(paginaAtual) && !obterToken()) {

        window.location.href = "login.html";

    }


    // Se já estiver autenticado, não permanecer na página de login
    if (paginaAtual === "login.html" && obterToken()) {

        window.location.href = "mesas.html";

    }

});