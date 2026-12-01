const produtos = [
  { id: 1, nome: "Mouse sem fio", categoria: "Periféricos", preco: 89.90, estoque: 15, ativo: true },
  { id: 2, nome: "Teclado mecânico", categoria: "Periféricos", preco: 249.90, estoque: 8, ativo: true },
  { id: 3, nome: "Monitor 24 polegadas", categoria: "Monitores", preco: 799.90, estoque: 5, ativo: true },
  { id: 4, nome: "Cabo HDMI", categoria: "Acessórios", preco: 29.90, estoque: 0, ativo: true },
  { id: 5, nome: "Headset USB", categoria: "Áudio", preco: 159.90, estoque: 12, ativo: true },
  { id: 6, nome: "Webcam HD", categoria: "Periféricos", preco: 189.90, estoque: 0, ativo: false },
  { id: 7, nome: "Monitor 27 polegadas", categoria: "Monitores", preco: 1199.90, estoque: 3, ativo: true },
  { id: 8, nome: "Caixa de som", categoria: "Áudio", preco: 119.90, estoque: 7, ativo: false },
  { id: 9, nome: "Hub USB", categoria: "Acessórios", preco: 69.90, estoque: 20, ativo: true },
  { id: 10, nome: "Mousepad", categoria: "Acessórios", preco: 24.90, estoque: 25, ativo: true }
];

console.log(produtos[0].nome);

console.log("Preco do Terceiro Produto: R$" +produtos[2].preco);

console.log("Quantidade de Produtos Cadastrados: " + produtos.length)

console.log("\nTodos Os Produtos: ")
produtos.forEach(produto => {
    console.log(produto.id + "- " + produto.nome + " - " + produto.preco);
});

let categoria = produtos.filter(produto => produto.categoria === "Acessórios")
console.log("\nProdutos da Categoria Acessórios: " + categoria.length)

let baratos = produtos.filter(produto => produto.preco < 100)
console.log("\nProdutos Baratos (menos de R$100): " + baratos.length)

let estoque = produtos.filter(produto => produto.estoque > 0)
console.log("\nProdutos em Estoque: " + estoque.length)

let ativos = produtos.filter(produto => produto.ativo === true && produto.estoque > 0)
console.log("\nProdutos Ativos em Estoque: " + ativos.length)

// EXERCÍCIO 4 - Buscando produto pelo ID

function buscarProdutoPorId(id) {
    return produtos.find(produto => produto.id === id);
}

// Testando com ID 3
const produtoEncontrado = buscarProdutoPorId(3);

if (produtoEncontrado) {
    console.log("\nProduto encontrado:", produtoEncontrado);
} else {
    console.log("\nProduto não encontrado");
}

// Testando com ID 99
const produtoNaoEncontrado = buscarProdutoPorId(99);

if (produtoNaoEncontrado) {
    console.log("\nProduto encontrado:", produtoNaoEncontrado);
} else {
    console.log("\nProduto não encontrado");
}


