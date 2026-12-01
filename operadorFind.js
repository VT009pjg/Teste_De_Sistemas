const produto = [
    {id: 1, nome: "Mouse", preco: 80 },
    {id: 2, nome: "Teclado", preco: 120 },
    {id: 3, nome: "Monitor", preco: 300 }
];

const produtoEncontrado = produto.find(produto => produto.id === 2);

console.log(produtoEncontrado);