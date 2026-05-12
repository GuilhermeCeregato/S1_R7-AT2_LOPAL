const readline = require('readline-sync');

let somaTotal = 0;
let continuar;

do {
    let numero = parseInt(readline.question("Digite um numero inteiro: "));
    somaTotal += numero;

    continuar = readline.question("Deseja inserir outro numero? (s/n): ").toLowerCase();
} while (continuar === 's');

console.log(`A soma total e: ${somaTotal}`);