const readline = require('readline-sync');

let nomeProduto;

do {
    nomeProduto = readline.question("Cadastre o nome do produto: ");
    
    if (nomeProduto.length < 3) {
        console.log("Nome invalido. O produto deve ter no minimo 3 caracteres.");
    }
} while (nomeProduto.length < 3);

console.log(`Produto "${nomeProduto}" cadastrado com sucesso!`);