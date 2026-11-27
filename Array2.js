// Exercício 1
let numeros = [1, 2, 3, 4, 5, 6];

let pares = numeros.filter(numero => numero % 2 === 0);
console.log(pares);


// Exercício 2
let valores = [5, 12, 8, 20, 3, 15];

valores.forEach(valor => {
    if (valor > 10) {
        console.log(valor);
    }
});


// Exercício 3
let nomes = ["Ana", "João", "Gabriel", "Lu"];

nomes.forEach(nome => {
    if (nome.length < 5) {
        console.log(nome);
    }
});


// Exercício 4
let lista = [0, 1, 0, 3, 5, 0, 7];

let semZeros = lista.filter(numero => numero !== 0);
console.log(semZeros);


// Exercício 5
let paises = ["Brasil", "Argentina", "Chile"];

paises.pop();
console.log(paises);


// Exercício 6
let senha = "12345678";

if (senha.length < 8) {
    console.log("O mínimo de caracteres para a senha é 8");
} else {
    console.log("senha válida");
}