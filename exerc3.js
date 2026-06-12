//calcular numero fatorial
// Para funcionar no terminal de quem vai corrigir, usamos o prompt-sync

const prompt = require('prompt-sync')()

function fatorial (){
    const numero = parseInt(prompt("Qual é o número?"))
    if(isNaN(numero)|| numero<=0){
        console.log("digite um número válido")
         setTimeout(fatorial,2000)
         return;
    }
    let ResultadoFatorial = 1
    for (let i=numero; i>0;i--){
        ResultadoFatorial*=i
    }
     console.log(`o fatorial de ${numero} é ${ResultadoFatorial}`)
    
     const repeticao = prompt("gostaria de calcular o fatorial de outro número?(S/N)").toLowerCase();  //padrão de resposta: S,s,N,n

    if(repeticao==="s"){
       setTimeout(fatorial,2000)
       return;
    }
    console.log ("programa encerrado")
    
}

fatorial();