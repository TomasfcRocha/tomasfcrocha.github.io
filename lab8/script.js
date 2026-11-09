// ==========================================
// A. Estado e Variáveis
// ==========================================

if (!localStorage.getItem('produtos-selecionados')) {
    localStorage.setItem('produtos-selecionados', JSON.stringify([]));
}

// ==========================================
// B. Funções utilitárias
// ==========================================

function criarProduto(produto) {
    const article = document.createElement('article');
    article.classList.add('produto-card');

    const titulo = document.createElement('h2');
    titulo.textContent = produto.title;

    const imagem = document.createElement('img');
    imagem.src = `https://ulusofona.pt${produto.image}`;
    imagem.alt = produto.title;

    const descricao = document.createElement('p');
    descricao.textContent = produto.description;
    descricao.classList.add('produto-descricao');

    const preco = document.createElement('p');
    preco.textContent = `Preço: €${Number(produto.price).toFixed(2)}`;
    preco.classList.add('produto-preco');

    const rating = document.createElement('p');
    rating.textContent = `Rating: ⭐ ${produto.rating.rate}`;
    rating.classList.add('produto-rating');

    const botaoAdicionar = document.createElement('button');
    botaoAdicionar.textContent = "+ Adicionar ao cesto";
    botaoAdicionar.classList.add('btn-adicionar');

    botaoAdicionar.addEventListener('click', () => {
        const cestoAtual = JSON.parse(localStorage.getItem('produtos-selecionados'));
        cestoAtual.push(produto);
        localStorage.setItem('produtos-selecionados', JSON.stringify(cestoAtual));
        atualizaCesto();
    });

    article.append(titulo, imagem, descricao, preco, rating, botaoAdicionar);
    return article;
}

function criaProdutoCesto(produto, index) {
    const article = document.createElement('article');
    article.classList.add('cesto-item');

    const titulo = document.createElement('h3');
    titulo.textContent = produto.title;

    const preco = document.createElement('p');
    preco.textContent = `€${Number(produto.price).toFixed(2)}`;

    const botaoRemover = document.createElement('button');
    botaoRemover.textContent = "Remover";
    botaoRemover.classList.add('btn-remover');

    botaoRemover.addEventListener('click', () => {
        const cestoAtual = JSON.parse(localStorage.getItem('produtos-selecionados'));
        cestoAtual.splice(index, 1);
        localStorage.setItem('produtos-selecionados', JSON.stringify(cestoAtual));
        atualizaCesto();
    });

    article.append(titulo, preco, botaoRemover);
    return article;
}

function renderizarProdutos(listaDeProdutos) {
    const sectionProdutos = document.querySelector('#produtos');
    sectionProdutos.innerHTML = '';

    listaDeProdutos.forEach(produto => {
        const novoArticle = criarProduto(produto);
        sectionProdutos.append(novoArticle);
    });
}

function preencherSelectCategorias(categorias) {
    const selectCategoria = document.querySelector('#filtro-categoria');

    categorias.forEach(categoria => {
        const option = document.createElement('option');
        const nomeCategoria = typeof categoria === 'object'
            ? (categoria.name || categoria.title || categoria.nome || categoria.category)
            : categoria;

        option.value = nomeCategoria;
        option.textContent = nomeCategoria;
        selectCategoria.append(option);
    });
}

function aplicarFiltrosEOrdenacao() {
    const categoriaSelecionada = document.querySelector('#filtro-categoria').value;
    const ordemPreco = document.querySelector('#ordenar-preco').value;
    const textoPesquisa = document.querySelector('#pesquisa-nome').value.trim().toLowerCase();

    // 1. Filtra por categoria
    let listaResultado = categoriaSelecionada === 'todas'
        ? [...todosOsProdutos]
        : todosOsProdutos.filter(produto => produto.category === categoriaSelecionada);

    // 2. Filtra pelo nome do produto (se houver texto pesquisado)
    if (textoPesquisa !== '') {
        listaResultado = listaResultado.filter(produto =>
            produto.title.toLowerCase().includes(textoPesquisa)
        );
    }

    // 3. Ordena por preço
    if (ordemPreco === 'crescente') {
        listaResultado.sort((a, b) => Number(a.price) - Number(b.price));
    } else if (ordemPreco === 'decrescente') {
        listaResultado.sort((a, b) => Number(b.price) - Number(a.price));
    }

    // 4. Renderiza o resultado final
    renderizarProdutos(listaResultado);
}
/**
 * Recolhe os dados do cesto e envia o pedido de compra para a API
 */
async function processarCompra() {
    const divResposta = document.querySelector('#resposta-compra');
    const listaCesto = JSON.parse(localStorage.getItem('produtos-selecionados')) || [];

    if (listaCesto.length === 0) {
        divResposta.textContent = 'O teu cesto está vazio. Adiciona produtos antes de comprar.';
        return;
    }

    // Extrai apenas os IDs dos produtos no cesto (ex:)
    const idsProdutos = listaCesto.map(produto => produto.id);
    const ehEstudante = document.querySelector('#estudante-deisi').checked;
    const cupao = document.querySelector('#cupao-desconto').value.trim();

    // Confirma no /docs se os nomes das chaves são exatamente estes
    const dadosPedido = {
        products: idsProdutos,
        student: ehEstudante,
        coupon: cupao
    };

    try {
        divResposta.textContent = 'A processar compra...';
        const resposta = await efetuarCompra(dadosPedido);

        // Confirma no /docs os nomes exatos dos campos de resposta (ex: totalCost e reference)
        divResposta.innerHTML = `
            <p><strong>Compra efetuada com sucesso!</strong></p>
            <p>Valor final a pagar: €${Number(resposta.totalCost).toFixed(2)}</p>
            <p>Referência para pagamento: <strong>${resposta.reference}</strong></p>
        `;

        // Opcional: limpa o cesto após a compra bem-sucedida
        localStorage.setItem('produtos-selecionados', JSON.stringify([]));
        atualizaCesto();
    } catch (erro) {
        divResposta.innerHTML = `<p style="color: red;">Erro na compra: ${erro.message}</p>`;
    }
}


function atualizaCesto() {
    const sectionCesto = document.querySelector('#cesto');
    sectionCesto.innerHTML = '';

    const tituloCesto = document.createElement('h2');
    tituloCesto.textContent = "O Seu Cesto";

    const containerItens = document.createElement('div');
    containerItens.classList.add('cesto-itens-container');

    const totalElemento = document.createElement('div');
    totalElemento.classList.add('cesto-total');

    const listaCesto = JSON.parse(localStorage.getItem('produtos-selecionados')) || [];
    let precoTotal = 0;

    listaCesto.forEach((produto, index) => {
        const novoArticle = criaProdutoCesto(produto, index);
        containerItens.append(novoArticle);
        precoTotal += Number(produto.price);
    });

    totalElemento.textContent = `Preço Total: €${precoTotal.toFixed(2)}`;
    sectionCesto.append(tituloCesto, containerItens, totalElemento);
}

// ==========================================
// C. Inicialização da Página e Eventos
// ==========================================
document.querySelector('#filtro-categoria').addEventListener('change', aplicarFiltrosEOrdenacao);
document.querySelector('#ordenar-preco').addEventListener('change', aplicarFiltrosEOrdenacao);
document.querySelector('#btn-pesquisar').addEventListener('click', aplicarFiltrosEOrdenacao);
document.querySelector('#btn-comprar').addEventListener('click', processarCompra);

// Opcional: permite também pesquisar ao carregar na tecla "Enter" dentro do input
document.querySelector('#pesquisa-nome').addEventListener('keyup', (event) => {
    if (event.key === 'Enter') {
        aplicarFiltrosEOrdenacao();
    }
});

atualizaCesto();