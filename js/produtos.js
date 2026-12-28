document.addEventListener("DOMContentLoaded", carregarProdutos);


async function carregarProdutos() {

    const container = document.getElementById("produtos");

    try {

        const produtos = await apiFetch("/api/produtos/listar.php");

        if (!Array.isArray(produtos) || produtos.length === 0) {

            container.textContent = "Nenhum produto encontrado.";

            return;

        }

        container.innerHTML = produtos.map(produto => `

            <article class="produto">

                <h2>${escaparHTML(produto.nome)}</h2>

                <p>
                    Categoria: ${escaparHTML(produto.categoria)}
                </p>

                <p>
                    ${formatarDinheiro(produto.preco)}
                </p>

            </article>

        `).join("");

    } catch (erro) {

        mostrarMensagem(erro.message, true);

    }

}