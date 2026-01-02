// ======= Get references to elements =======
const form = document.getElementById("book-form");
const list = document.getElementById("book-list");
const status = document.getElementById("status");

// ======= Render books in the table =======
function render() {
  // Clear existing rows
  list.innerHTML = "";

  // Add each book as a row
  books.forEach(book => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${book.title}</td>
      <td>${book.author}</td>
      <td>${book.pages}</td>
      <td>${book.tag}</td>
      <td>${book.dateAdded}</td>
      <td><button class="delete-btn" data-id="${book.id}">Delete</button></td>
    `;
    list.appendChild(row);
  });
}

// ======= Handle form submission =======
form.addEventListener("submit", e => {
  e.preventDefault();

  // Create new book object
  const book = {
    id: Date.now(), // unique ID
    title: document.getElementById("title").value,
    author: document.getElementById("author").value,
    pages: document.getElementById("pages").value,
    tag: document.getElementById("tag").value,
    dateAdded: document.getElementById("dateAdded").value,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  // Add book to state + localStorage
  addBook(book);

  // Re-render table
  render();

  // Show status message
  status.textContent = "Your book was added successfully";

  // Reset form
  form.reset();
});

// ======= Delete button using event delegation =======
list.addEventListener("click", e => {
  if (e.target.classList.contains("delete-btn")) {
    const id = parseInt(e.target.dataset.id);

    // Remove from state
    books = books.filter(b => b.id !== id);

    // Save updated list
    saveBooks(books);

    // Re-render table
    render();

    // Show status
    status.textContent = "Book deleted successfully";
  }
});

// ======= Initial render on page load =======
render();
const totalBooksEl = document.getElementById("total-books");
const totalPagesEl = document.getElementById("total-pages");
const searchInput = document.getElementById("search-title");

function updateDashboard() {
  totalBooksEl.textContent = books.length;
  totalPagesEl.textContent = books.reduce((sum, b) => sum + Number(b.pages), 0);
}

function renderSearch(filteredBooks = books) {
  list.innerHTML = "";
  filteredBooks.forEach(book => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${book.title}</td>
      <td>${book.author}</td>
      <td>${book.pages}</td>
      <td>${book.tag}</td>
      <td>${book.dateAdded}</td>
      <td><button class="delete-btn" data-id="${book.id}">Delete</button></td>
    `;
    list.appendChild(row);
  });
  updateDashboard();
}

// Replace all calls to render() with renderSearch()
renderSearch();

// Add regex search
searchInput.addEventListener("input", () => {
  const pattern = searchInput.value;
  let regex = null;
  try {
    regex = new RegExp(pattern, "i");
  } catch {
    regex = null; // invalid regex
  }

  const filtered = regex
    ? books.filter(b => regex.test(b.title))
    : books;

  renderSearch(filtered);
});