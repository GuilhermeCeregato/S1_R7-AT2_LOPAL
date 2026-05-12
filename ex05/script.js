const readline = require('readline-sync');

let totalPedido = 0;
let opcao;

do {
    console.log("\n--- MENU CAFETERIA ---");
    console.log("1 - Cafe Expresso (R$ 5,00)");
    console.log("2 - Cappuccino (R$ 7,00)");
    console.log("3 - Pao de Queijo (R$ 4,00)");
    console.log("0 - Finalizar Pedido");
    
    opcao = parseInt(readline.question("Escolha uma opcao: "));

    switch (opcao) {
        case 1:
            totalPedido += 5;
            console.log("Cafe Expresso adicionado!");
            break;
        case 2:
            totalPedido += 7;
            console.log("Cappuccino adicionado!");
            break;
        case 3:
            totalPedido += 4;
            console.log("Pao de Queijo adicionado!");
            break;
        case 0:
            break;
        default:
            console.log("Opcao invalida");
    }
} while (opcao !== 0);

console.log(`\nPedido finalizado. O total da sua conta e R$ ${totalPedido.toFixed(2)}`);