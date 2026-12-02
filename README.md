# Library Management System API — v1

A REST API built with Node.js and Express for managing books and library users. This version uses local JSON files and does **not** require MongoDB.

## Features

- List, create, retrieve, update, and delete books and users
- View issued-book reports
- Check a user's subscription and overdue status
- Use sample data from `data/books.json` and `data/users.json`

## Getting started

**Requirements:** Node.js and npm.

```bash
npm install
npm run dev
```

The server runs at `http://localhost:8081`. To start it without Nodemon, run:

```bash
npm start
```

## API endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/` | Welcome message |
| `GET` | `/books` | List books |
| `GET` | `/books/:id` | Get a book by ID |
| `POST` | `/books` | Add a book |
| `PUT` | `/books/:id` | Update a book |
| `DELETE` | `/books/:id` | Delete a book |
| `GET` | `/books/issued/report` | View issued books and borrowers |
| `GET` | `/users` | List users |
| `GET` | `/users/:id` | Get a user by ID |
| `POST` | `/users` | Register a user |
| `PUT` | `/users/:id` | Update a user |
| `DELETE` | `/users/:id` | Delete a user |
| `GET` | `/users/subscriptions/:id` | View subscription and overdue details |

Send JSON with `Content-Type: application/json` for `POST` and `PUT` requests. A book creation request takes these fields:

```json
{
  "id": "book-101",
  "name": "The Hobbit",
  "author": "J. R. R. Tolkien",
  "genre": "Fantasy",
  "price": "12.99",
  "publisher": "Allen & Unwin",
  "booksCount": "5"
}
```

For `PUT` requests, wrap the fields to update in a `data` object:

```json
{
  "data": {
    "booksCount": "8"
  }
}
```

## Data storage

The JSON files provide the initial data when the server starts. API changes are held in memory only; they are **not written back to the files** and are lost when the server restarts.
