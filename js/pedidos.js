document.addEventListener("DOMContentLoaded", inicializarPedidos);


let idComandaAtual = null;


// Inicializar página
async function inicializarPedidos() {

    const parametros = new URLSearchParams(window.location.search);

    idComandaAtual = Number(parametros.get("id"));

    if (!idComandaAtual) {

        mostrarMensagem("Comanda não informada.", true);

        return;

    }


    document.getElementById("identificacaoComanda").textContent =
        `Comanda #${idComandaAtual}`;


    document.getElementById("formPedido").addEventListener(
        "submit",
        enviarPedido
    );


    // Carregar produtos e pedidos
    await Promise.all([

        carregarProdutosParaPedido(),

        carregarPedidos()

    ]);

}


// Buscar produtos para adicionar ao pedido
async function carregarProdutosParaPedido() {

    const container = document.getElementById("itensPedido");

    try {

        const produtos = await apiFetch("/api/produtos/listar.php");

        if (!Array.isArray(produtos) || produtos.length === 0) {

            container.textContent = "Nenhum produto disponível.";

            return;

        }


        container.innerHTML = produtos.map(produto => `

            <div class="item-formulario">

                <label for="produto-${escaparHTML(produto.id)}">

                    ${escaparHTML(produto.nome)}

                    -

                    ${formatarDinheiro(produto.preco)}

                </label>

                <input

                    type="number"

                    id="produto-${escaparHTML(produto.id)}"

                    min="0"

                    step="1"

                    value="0"

                    data-produto-id="${escaparHTML(produto.id)}"

                >

            </div>

        `).join("");


    } catch (erro) {

        mostrarMensagem(erro.message, true);

    }

}


// Buscar pedidos da comanda
async function carregarPedidos() {

    const container = document.getElementById("pedidos");

    try {

        const pedidos = await apiFetch(
            `/api/comandas/pedidos.php?id=${encodeURIComponent(idComandaAtual)}`
        );


        if (!Array.isArray(pedidos) || pedidos.length === 0) {

            container.textContent =
                "Esta comanda ainda não possui pedidos.";

            return;

        }


        container.innerHTML = pedidos.map(pedido => `

            <article class="pedido">

                <h3>
                    Pedido #${escaparHTML(pedido.id)}
                </h3>

                <p>
                    Total: ${formatarDinheiro(pedido.total)}
                </p>

                <ul>

                    ${(pedido.itens || []).map(item => `

                        <li>

                            ${escaparHTML(item.quantidade)}x

                            ${escaparHTML(item.produto)}

                            -

                            ${formatarDinheiro(item.preco)}

                        </li>

                    `).join("")}

                </ul>

            </article>

        `).join("");


    } catch (erro) {

        mostrarMensagem(erro.message, true);

    }

}


// Enviar novo pedido
async function enviarPedido(evento) {

    evento.preventDefault();


    // Recuperar produtos selecionados
    const inputs = document.querySelectorAll(
        "#itensPedido input[data-produto-id]"
    );


    const itens = [...inputs].map(input => ({

        produto_id: Number(input.dataset.produtoId),

        quantidade: Number(input.value)

    })).filter(item =>

        Number.isInteger(item.quantidade) &&

        item.quantidade > 0

    );


    if (itens.length === 0) {

        mostrarMensagem(
            "Selecione pelo menos um produto.",
            true
        );

        return;

    }


    try {

        const resultado = await apiFetch(
            "/api/pedidos/criar.php",
            "POST",
            {
                comanda_id: idComandaAtual,
                itens: itens
            }
        );


        mostrarMensagem("Pedido enviado com sucesso.");


        // Limpar quantidades selecionadas
        inputs.forEach(input => {

            input.value = 0;

        });


        // Atualizar a lista de pedidos
        await carregarPedidos();


    } catch (erro) {

        mostrarMensagem(erro.message, true);

    }

}