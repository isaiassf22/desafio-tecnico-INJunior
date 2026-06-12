
import {booksByCategory} from "./booksByCategory.mjs"

function countBooksInCategory(arrayOfBooks){
  
    const quantidadeDeLivrosPorCategoria ={}

    arrayOfBooks.forEach(element => {

        let categoria =  element.category
        let qtdDeLivros = element.books.length
        quantidadeDeLivrosPorCategoria[categoria]=qtdDeLivros
    });
    return(quantidadeDeLivrosPorCategoria)
}



console.log(countBooksInCategory(booksByCategory))