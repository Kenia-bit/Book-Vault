let books = loadBooks();

function addBook(book) {
  books.push(book);
  saveBooks(books);
}