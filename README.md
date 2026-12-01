# Library Management System API

A Node.js and Express backend project for managing library users, books, book
loans, subscriptions, and fines.

> **Project status:** The API is a work in progress. At present, only the health
> check route (`GET /`) is implemented. The user, book, loan, and subscription
> routes below describe planned functionality and are not available yet.

## Requirements

- Node.js and npm

## Getting started

From the project directory, install dependencies:

```bash
npm install
```

Start the server with automatic restarts during development:

```bash
npm run dev
```

Or start it normally:

```bash
npm start
```

The server listens on **port 8081**.

## Implemented endpoint

### `GET /`

Returns a welcome message. For example:

```json
{
  "message": "Welcome to the Library Management System"
}
```

Try it at `http://localhost:8081/`.

## Planned API

These routes are proposed for future implementation. They are not currently
handled by the server.

| Method | Route | Planned behavior |
| --- | --- | --- |
| `GET` | `/users` | List users |
| `POST` | `/users` | Register a user |
| `GET` | `/users/:id` | Get a user by ID |
| `PUT` | `/users/:id` | Update a user |
| `DELETE` | `/users/:id` | Delete a user, subject to outstanding loans or fines |
| `GET` | `/users/:id/subscription-details` | Get a user's subscription status, expiry, and fines |
| `GET` | `/books` | List books |
| `POST` | `/books` | Add a book |
| `GET` | `/books/:id` | Get a book by ID |
| `PUT` | `/books/:id` | Update a book |
| `DELETE` | `/books/:id` | Delete a book |
| `GET` | `/books/issued` | List issued books |
| `GET` | `/books/issued/with-fines` | List issued books with calculated fines |

## Subscription policy (planned)

| Subscription | Duration |
| --- | --- |
| Basic | 3 months |
| Standard | 6 months |
| Premium | 12 months |

The initial requirements propose a **$100 late-renewal fee** and a **$100
overdue-book fine**. If both apply, the total is **$200**. Fee calculation and
due-date rules have not yet been implemented.

## Sample data

The `data/` directory contains sample records in `users.json` and `books.json`.
The current server does not yet load or modify these files.

## Available npm scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the server with Nodemon |
| `npm start` | Start the server with Node.js |
