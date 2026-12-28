
document.addEventListener("DOMContentLoaded", () => {

    // Formulário de login
    const formLogin = document.getElementById("formLogin");

    if (formLogin) {

        formLogin.addEventListener("submit", async (evento) => {

            evento.preventDefault();

            const nome = document.getElementById("nome").value.trim();
            const senha = document.getElementById("senha").value;

            try {

                mostrarMensagem("Entrando...");

                const resultado = await apiFetch(
                    "/api/login.php",
                    "POST",
                    {
                        nome: nome,
                        senha: senha
                    }
                );

                // Guardar apenas os dados do garçom
                localStorage.setItem(
                    "garcom",
                    JSON.stringify(resultado.garcom || {})
                );

                // Ir para as mesas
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

                localStorage.removeItem("garcom");

                window.location.href = "login.html";

            }

        });

    }

});
