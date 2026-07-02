const senha = "123456";
let tentativas = 3;

do {
    let confirmaSenha = prompt("Informe sua senha:");

    if (confirmaSenha === senha) {
        console.log("Acesso Permitido!!!");
        break;
    } else {
        tentativas--;
        console.log(`senha Incorreta. Restam ${tentativas} tentativa(s).`);
    }

} while (tentativas > 0);