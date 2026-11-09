
carregarProdutos();
// main.js
let todosOsProdutos = [];

async function carregarProdutos() {
    try {
        const response = await fetch('https://deisishop.pw.deisi.ulusofona.pt/products');
        if (!response.ok) {
            throw new Error(`Erro HTTP: ${response.status}`);
        }
        todosOsProdutos = await response.json();
        renderizarProdutos(todosOsProdutos);
    } catch (error) {
        console.error('Erro ao carregar os produtos:', error);
    }
}

async function carregarCategorias() {
    try {
        const response = await fetch('https://deisishop.pw.deisi.ulusofona.pt/categories');
        if (!response.ok) {
            throw new Error(`Erro HTTP: ${response.status}`);
        }
        const categorias = await response.json();
        preencherSelectCategorias(categorias);
    } catch (error) {
        console.error('Erro ao carregar as categorias:', error);
    }
}

// ==========================================
// main.js - Pedido POST /buy
// ==========================================

async function efetuarCompra(dadosCompra) {
    const response = await fetch('https://deisishop.pw.deisi.ulusofona.pt/buy', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(dadosCompra)
    });

    const resultado = await response.json();

    if (!response.ok) {
        // Lança a mensagem de erro devolvida pela API (ex: erro 400 ou 404)
        throw new Error(resultado.error || resultado.detail || `Erro HTTP: ${response.status}`);
    }

    return resultado;
}


carregarProdutos();
carregarCategorias();
