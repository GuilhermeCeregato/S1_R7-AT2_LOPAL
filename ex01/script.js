const readline = require('readline-sync');

const senhaCorreta = "1234";
let senhaDigitada;

do {
    senhaDigitada = readline.question("Digite a senha: ");
    if (senhaDigitada !== senhaCorreta) {
        console.log("Senha incorreta! Tente novamente.");
    }
} while (senhaDigitada !== senhaCorreta);

console.log("Acesso Permitido");