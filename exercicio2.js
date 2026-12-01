const cliente = {
    id: 1,
    nome: "Carlos Oliveira",
    endereco: {
        rua: "Rua das Flores",
        num: 123,
        cidade: "São Paulo"
    },
    interesses: ["tecnologia", "esportes", "jogos"]
};

console.log("Cidade do Cliente: " + cliente.endereco.cidade);

console.log("Interesses do Cliente: " + cliente.interesses[0]);

const enderecoAtualizado = {
    ...cliente,
    endereco: {
        ...cliente.endereco,
        cidade: "Rio de Janeiro"
    }
};
console.log("Endereço Atualizado: " + enderecoAtualizado.endereco.cidade);

enderecoAtualizado.interesses.forEach(interese => {
    console.log("Interesse: " + interese);
});