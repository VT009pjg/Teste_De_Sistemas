let livros = [
    { titulo: "Dom Casmurro", autor: "Machado de Assis", ano: 1899},
    { titulo: "1984", autor: "George Orwell", ano: 1948},
    { titulo: "sapiens", autor: "Yuval Noah Harari", ano: 2011}
];

console.log(livros[0].titulo);

livros.forEach(livro => console.log(livro.titulo))

let recente = livros.filter(livro => livro.ano > 2010)
console.log(recente)