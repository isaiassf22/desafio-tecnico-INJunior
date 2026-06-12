import {booksByCategory} from "./booksByCategory.mjs"


function author(arrayOfBooks){

    const autores = new Set()

    arrayOfBooks.forEach(element => {

        let livros = element.books
        livros.forEach(livro => {
            autores.add(livro.author)
        });
    });

    return [...autores]
}


console.log(author(booksByCategory))