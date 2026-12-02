# Library Management System API

A REST API built with Node.js and Express for managing library books and users.

## Run locally

```bash
npm install
npm run dev
```

The server runs at `http://localhost:8081`. Use `npm start` to run without Nodemon.

## Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/` | Welcome message |
| `GET`, `POST` | `/books` | List or add books |
| `GET`, `PUT`, `DELETE` | `/books/:id` | View, update, or delete a book |
| `GET` | `/books/issued/report` | View issued-book and borrower details |
| `GET`, `POST` | `/users` | List or register users |
| `GET`, `PUT`, `DELETE` | `/users/:id` | View, update, or delete a user |
| `GET` | `/users/subscriptions/:id` | View subscription status and fines |

Send JSON bodies with `Content-Type: application/json` for `POST` and `PUT` requests. Updates expect a `data` object, for example:

```json
{ "data": { "name": "Updated name" } }
```

Data is loaded from `data/books.json` and `data/users.json` into memory. Changes made through the API are not saved to disk and reset when the server restarts.
