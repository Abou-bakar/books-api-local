const express = require("express");
const express = require("mongoose");
const app = express();
const PORT = 3000;

// Middleware to parse JSON
app.use(express.json());

// In-memory database (array to store books)
let books = [];
let nextId = 1;

// Basic route to test server
app.get('/', (req, res) => {
    res.send('Welcome to Book CRUD API! Visit /books to see all books.')
});

// CREATE: Add a new book (POST /books)
app.post('/books', (req, res) => {
    const { title, author } = req.body;

    // Validation: Check if title and author are provided
    if (!title && !author) {
        return res.status(400).json({
            error: 'Title and author are required'
        })
    }

    // Create new book object
    const newBook = {
        id: nextId++,
        title,
        author
    };

    // Add to books array
    books.push(newBook);

    // Return the created book with 201 status
    res.status(201).json(newBook)
});

// READ: Get all books (GET /books)
app.get('/books', (req, res) => {
    res.json(books);
});

// READ: Get a single book by ID (GET /books/:id)
app.get('/books/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const book = books.find(b => b.id === id);

    if (!book) {
        return res.status(404).json({
            error: 'Book not found'
        });
    }

    res.json(book);
});

// UPDATE: Modify a book's details (PUT /books/:id)
app.put('/books/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const book = books.find(b => b.id === id);

    if (!book) {
        return res.status(404).json({
            error: 'Book not found'
        });
    }

    const { title, author } = req.body;

    // Update book details
    if (title) book.title = title;
    if (author) book.author = author;

    res.json(book);
});

// DELETE: Remove a book (DELETE /books/:id)
app.delete('/books/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const bookIndex = books.findIndex(b => b.id === id);

    if (bookIndex === -1) {
    return res.status(404).json({ 
      error: 'Book not found' 
    });
  }

   // Remove book from array
   books.splice(bookIndex, 1);

   // 204 = successful deletion with no content
   res.status(204).send();
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log(`Try visiting http://localhost:${PORT}/books`);
})