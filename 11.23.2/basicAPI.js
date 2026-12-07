import express from "express";

const port = 3000;
const app = express();
app.use(express.json());

const books = [
    { id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald" },
    { id: 2, title: "To Kill a Mockingbird", author: "Harper Lee" },
    { id: 3, title: "1984", author: "George Orwell" },
    { id: 4, title: "Pride and Prejudice", author: "Jane Austen" },
    { id: 5, title: "The Catcher in the Rye", author: "J.D. Salinger" },
    { id: 6, title: "The Hobbit", author: "J.R.R. Tolkien" },
    { id: 7, title: "Fahrenheit 451", author: "Ray Bradbury" },
    { id: 8, title: "Moby-Dick", author: "Herman Melville" },
    { id: 9, title: "War and Peace", author: "Leo Tolstoy" },
    { id: 10, title: "The Odyssey", author: "Homer" }
];

app.get("/books", (req, res) => {
    res.json(books);
});

app.get("/", (req, res) => {
    res.send("<h1>Hello, World!</h1>");
});

app.get("/books/:id", (req, res) => {
    const bookId = +req.params.id;
    const book = books.find(b => b.id === bookId);
    if (!book)
        res.status(404).json({ error: "Book not found" });
    else
        res.json(book);
});

app.post("/books", (req, res) => {
    const { title } = req.body;
    if (!title) {
        return res.status(400).json({ error: "Title is required" });
    }
    const id = Math.max(...books.map(b => b.id)) + 1;
    const newBook = { id, title };
    books.push(newBook);
    res.status(201).json(newBook);
});

app.put("/books/:id", (req, res) => {
    const bookId = +req.params.id;
    const { title } = req.body;
    if (!title) {
        return res.status(400).json({ error: "Title is required" });
    }
    const book = books.find(b => b.id === bookId);
    if (!book) {
        const id = Math.max(...books.map(b => b.id)) + 1;
        const newBook = { id, title };
        books.push(newBook);
        res.status(201).json(newBook);
    }
    book.title = title;
    res.json(book);
});

app.delete("/books/:id", (req, res) => {
    const bookId = +req.params.id;
    const book = books.find(b => b.id === bookId);
    if (!book)
        res.status(404).json({ error: "Book not found" });

    books.splice(books.indexOf(book), 1);
    res.json({ message: "Book deleted successfully" });

});

app.post("/books", (req, res) => {
    const newBook = req.body;
    newBook.id = books.length + 1;
    books.push(newBook);
    res.status(201).json(newBook);
});


app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});


