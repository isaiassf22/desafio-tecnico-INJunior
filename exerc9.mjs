
function compactarTexto(str){

    const arr = str.split("")
    console.log(arr)
    const frequenciaDeLetras = {}
    arr.forEach(e => {
        if(frequenciaDeLetras[e]){
            frequenciaDeLetras[e]++
        }else{
            frequenciaDeLetras[e] = 1
        }
    });
    console.log(frequenciaDeLetras)
}


compactarTexto("mmmwerrfaaz")