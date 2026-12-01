// Criando o objeto produto
const produto = {
    id: 101,
    nome: "Teclado",
    preco: 150,
    estoque: 8,
    categoria: "Periféricos"
};

// Calculando o valor total em estoque
let valorTotal = produto.preco * produto.estoque;

console.log("Valor total em estoque: R$ " + valorTotal.toFixed(2));

// Exibindo os dados do produto
console.log(
    produto.nome + " – R$ " + produto.preco.toFixed(2) +
    " – Estoque: " + produto.estoque
);

// Simulando a venda de duas unidades
produto.estoque -= 2;

// Exibindo o estoque atualizado
console.log("Estoque após a venda: " + produto.estoque);

// Verificando disponibilidade
if (produto.estoque > 0) {
    console.log("Produto disponível");
} else {
    console.log("Produto esgotado");
}