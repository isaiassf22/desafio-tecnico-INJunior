
function compactarTexto(str){

    if(!str){
        return -1
    }
    let resultado = ""
    let contadorEmSequencia = 1
    for (let i=0; i<str.length; i++){
        if(str[i]===str[i+1]){
            contadorEmSequencia++
        }else{
            resultado+= str[i] + contadorEmSequencia;
            contadorEmSequencia = 1
        }
    }
    return resultado
}


console.log(compactarTexto("mmmwerrfaazzz"))