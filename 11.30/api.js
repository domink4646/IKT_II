import express from 'express';

const app = express();
const port = 3000;

app.use(express.json());

const names = [
    { id: 1, name: "Alice", age: 25 },
    { id: 2, name: "Bob", age: 30 },
    { id: 3, name: "Charlie", age: 35 },
    { id: 4, name: "David", age: 40 },
    { id: 5, name: "Eve", age: 45 },
    { id: 6, name: "Frank", age: 50 },
    { id: 7, name: "Grace", age: 55 },
    { id: 8, name: "Heidi", age: 60 },
    { id: 9, name: "Ivan", age: 65 },
    { id: 10, name: "Judy", age: 70 }
];

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});