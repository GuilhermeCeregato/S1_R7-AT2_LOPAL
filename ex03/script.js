const readline = require('readline-sync');

const numeroSecreto = 7;
let palpite;
let tentativas = 0;

do {
    palpite = parseInt(readline.question("Adivinhe o numero secreto (1 a 10): "));
    tentativas++;

    if (palpite !== numeroSecreto) {
        console.log("Errado! Tente outra vez.");
    }
} while (palpite !== numeroSecreto);

console.log(`Parabens! Voce acertou em ${tentativas} tentativas.`);