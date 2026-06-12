//Algoritmo que converte moedas.
function converteCambio(reais) {
    reais = Number(reais);
    if (isNaN(reais)){
        console.log("Por favor, digite um numero válido.")
    }
    var euro = 0;
    var dolar = 0;
    if (reais > 0) {
        dolar = Number((reais / 5.70).toFixed(2));
        euro = Number((reais / 6.10).toFixed(2));
    }
    else {
        return console.log("coloque um valor acima de 0 para ser convertido.");
    }
    return console.log(`convertendo ${reais} reais temos ${dolar} dolares ou ${euro} euros`);
}
converteCambio(20);
