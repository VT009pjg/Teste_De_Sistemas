const produto = {
    id: 1,
    nome: "Mouse",
    preco: 80
}

const produtoAtualizado = {
    ...produto,
    preco: 100
}

console.log(produto);

console.log(produtoAtualizado);