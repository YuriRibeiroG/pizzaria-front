document.addEventListener("DOMContentLoaded", carregarMesas);


async function carregarMesas() {

    const container = document.getElementById("mesas");

    try {

        const mesas = await apiFetch("/api/mesas/listar.php");

        if (!Array.isArray(mesas) || mesas.length === 0) {

            container.textContent = "Nenhuma mesa encontrada.";

            return;

        }

        container.innerHTML = mesas.map(mesa => `

            <article class="mesa">

                <h2>Mesa ${escaparHTML(mesa.numero)}</h2>

                <p>
                    Lugares: ${escaparHTML(mesa.quantidade_lugares)}
                </p>

                <button
                    type="button"
                    data-mesa-id="${escaparHTML(mesa.id)}"
                    data-comanda-id="${escaparHTML(mesa.comanda_id ?? "")}"
                >
                    ${mesa.comanda_id ? "Ver comanda" : "Criar comanda"}
                </button>

            </article>

        `).join("");


        // Adicionar eventos aos botões
        container.querySelectorAll("button").forEach(botao => {

            botao.addEventListener("click", async () => {

                const comandaId = botao.dataset.comandaId;

                // Se já existir uma comanda, abrir pedidos
                if (comandaId) {

                    window.location.href =
                        `pedidos.html?id=${encodeURIComponent(comandaId)}`;

                    return;

                }


                // Criar uma nova comanda
                try {

                    const resultado = await apiFetch(
                        "/api/comandas/criar.php",
                        "POST",
                        {
                            mesa_id: Number(botao.dataset.mesaId)
                        }
                    );

                    window.location.href =
                        `pedidos.html?id=${encodeURIComponent(resultado.id)}`;

                } catch (erro) {

                    mostrarMensagem(erro.message, true);

                }

            });

        });

    } catch (erro) {

        mostrarMensagem(erro.message, true);

    }

}