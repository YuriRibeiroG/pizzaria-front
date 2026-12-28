document.addEventListener("DOMContentLoaded", carregarComandas);


async function carregarComandas() {

    const container = document.getElementById("comandas");

    try {

        const comandas = await apiFetch("/api/comandas/listar.php");

        if (!Array.isArray(comandas) || comandas.length === 0) {

            container.textContent = "Nenhuma comanda encontrada.";

            return;

        }

        container.innerHTML = comandas.map(comanda => `

            <article class="comanda">

                <h2>
                    Comanda #${escaparHTML(comanda.id)}
                </h2>

                <p>
                    Mesa: ${escaparHTML(comanda.mesa)}
                </p>

                <p>
                    Total: ${formatarDinheiro(comanda.total)}
                </p>

                <button
                    type="button"
                    data-id="${escaparHTML(comanda.id)}"
                >
                    Ver pedidos
                </button>

                <button
                    type="button"
                    data-fechar-id="${escaparHTML(comanda.id)}"
                >
                    Fechar comanda
                </button>

            </article>

        `).join("");


        // Abrir os pedidos da comanda
        container.querySelectorAll("[data-id]").forEach(botao => {

            botao.addEventListener("click", () => {

                const id = botao.dataset.id;

                window.location.href =
                    `pedidos.html?id=${encodeURIComponent(id)}`;

            });

        });


        // Fechar comanda
        container.querySelectorAll("[data-fechar-id]").forEach(botao => {

            botao.addEventListener("click", async () => {

                const confirmar = confirm(
                    "Deseja realmente fechar esta comanda?"
                );

                if (!confirmar) return;

                try {

                    await apiFetch(
                        "/api/comandas/fechar.php",
                        "POST",
                        {
                            id: Number(botao.dataset.fecharId)
                        }
                    );

                    mostrarMensagem("Comanda fechada com sucesso.");

                    carregarComandas();

                } catch (erro) {

                    mostrarMensagem(erro.message, true);

                }

            });

        });

    } catch (erro) {

        mostrarMensagem(erro.message, true);

    }

}