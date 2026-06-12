//verificar se a frase é um palindromo

const prompt = require('prompt-sync')()

function verificaPalindromo(){
    const frase = prompt("Escreva uma frase: ").toLowerCase();
    const fraseSemespaco = frase.split(" ").join("");
    const reverso = fraseSemespaco.split("").reverse().join("");
    if (fraseSemespaco===reverso){
        return console.log(`${frase} é um palindromo`)
    }
    console.log(`${frase} não é um palindromo`)
}

verificaPalindromo()

/*
    teste os exemplos:
    ama
    arara
    subi no onibus
    a torre da derrota

    e o que mais quiser 
*/