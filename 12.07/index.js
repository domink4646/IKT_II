import express from "express";

const app = express();
const PORT = 3000;

const books = [
    { id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald", year: 1925 },
    { id: 2, title: "To Kill a Mockingbird", author: "Harper Lee", year: 1960 },
    { id: 3, title: "1984", author: "George Orwell", year: 1948 },
    { id: 4, title: "Pride and Prejudice", author: "Jane Austen", year: 1813 },
    { id: 5, title: "The Catcher in the Rye", author: "J.D. Salinger", year: 1951 }
];

app.use(express.json());

// Get all books
app.get("/books", (req, res) => {
    res.json(books);
});

// Get a book by ID

app.get("/books/:id", (req, res) => {
    const bookId = parseInt(req.params.id);
    const book = books.find(b => b.id === bookId);
    if (!book) {
        return res.status(404).json({ error: "Book not found" });
    }
    res.json(book);
});

// POST a new book

app.post("/books", (req, res) => {
    const { title, author, year } = req.body;
    if (!title || !author) {
        return res.status(400).json({ error: "Title and author are required" });
    }
    if (!year) {
        return res.status(400).json({ error: "Year is required" });
    }
    const id = Math.max(...books.map(b => b.id), 0) + 1;
    const newBook = { id, title, author, year };
    books.push(newBook);
    res.status(201).json(newBook);
});

// PUT to update a book by ID

app.put("/books/:id", (req, res) => {
    const bookId = parseInt(req.params.id);
    const book = books.find(b => b.id === bookId);
    if (!book) {
        return res.status(404).json({ error: "Book not found" });
    }

    const { title, author, year } = req.body;
    if (title) book.title = title;
    if (author) book.author = author;
    if (year) book.year = year;
    res.json(book);
});

// DELETE a book by ID
app.delete("/books/:id", (req, res) => {
    const bookId = parseInt(req.params.id);
    const bookIndex = books.findIndex(b => b.id === bookId);

    if (bookIndex === -1) {
        return res.status(404).json({ error: "Book not found" });
    }
    books.splice(bookIndex, 1);
    res.status(200).json({ message: "Book deleted successfully" });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
