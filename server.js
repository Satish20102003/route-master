const express = require("express");

const app = express();

// Port

const PORT = 3000;

// Sample Data

const books = [

    {
        id: 1,
        title: "The Alchemist",
        author: "Paulo Coelho"
    },

    {
        id: 2,
        title: "Rich Dad Poor Dad",
        author: "Robert Kiyosaki"
    }

];

const authors = [

    {
        id: 1,
        name: "Paulo Coelho"
    },

    {
        id: 2,
        name: "Robert Kiyosaki"
    }

];

// Home Route

app.get("/", (req, res) => {

    res.send("Welcome to Bookstore API");
});

// Books Route

app.get("/books", (req, res) => {

    res.json(books);
});

// Authors Route

app.get("/authors", (req, res) => {

    res.json(authors);
});

// Single Book Route

app.get("/books/:id", (req, res) => {

    const book = books.find(
        (b) => b.id == req.params.id
    );

    if (book) {

        res.json(book);
    }

    else {

        res.status(404).send("Book Not Found");
    }
});

// Single Author Route

app.get("/authors/:id", (req, res) => {

    const author = authors.find(
        (a) => a.id == req.params.id
    );

    if (author) {

        res.json(author);
    }

    else {

        res.status(404).send("Author Not Found");
    }
});

// Start Server

app.listen(PORT, () => {

    console.log(
        `Server running on http://localhost:${PORT}`
    );

});