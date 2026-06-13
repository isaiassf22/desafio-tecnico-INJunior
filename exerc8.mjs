
import promptSync from 'prompt-sync';
import { setTimeout } from 'timers/promises'; 

const prompt = promptSync();

async function analisarConsumo(arr){
    const limite = Number(prompt("Qual o limite de consumo?" ))
    let caixaDeRetorno=[]
    if(!isNaN(limite)){
        arr.forEach((element, index) => {
            if(element<limite){
                caixaDeRetorno.push("Economico")
            } else if(element===limite) {
                caixaDeRetorno.push("No limite")
            }else {
                caixaDeRetorno.push("Acha que é socio da Enel")
            }
            console.log(`\n Aparelho ${index+1}: ${caixaDeRetorno[index]}`)
        });
    }else{
        console.log("Digite um numero valido, reiniciando aplicação em 2 segundos")
        await setTimeout(2000);
        return analisarConsumo(arr)
    }
    return caixaDeRetorno
}

console.log(await analisarConsumo([20,50,40,50,70,80,35,43,53,99]))