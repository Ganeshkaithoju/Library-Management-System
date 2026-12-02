# Library Management System API

A REST API built with Node.js, Express, and MongoDB. It manages library books and users, including book issue reports and subscription details.

## Features

- Create, view, update, and delete books and users
- View issued-book reports and user subscription details
- Store application data in MongoDB using Mongoose
- Organize API logic with routes, controllers, models, and a DTO

## Requirements

- Node.js 20.19 or newer
- npm
- A MongoDB database (local or MongoDB Atlas)

## Setup

1. Clone the repository and install dependencies:

   ```bash
   git clone https://github.com/Ganeshkaithoju/Library-Management-System.git
   cd Library-Management-System
   npm install
   ```

2. Create a `.env` file in the project root and set your MongoDB connection string:

   ```env
   MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-host>/<database>?retryWrites=true&w=majority
   ```

   For a local MongoDB instance, for example:

   ```env
   MONGODB_URI=mongodb://127.0.0.1:27017/library-management-system
   ```

   Replace the placeholders with your own database details. URL-encode special characters in Atlas usernames or passwords. **Never commit `.env` or paste database credentials into the README.**

3. Start the server:

   ```bash
   npm run dev
   ```

   The API is available at `http://localhost:8081`. To run without Nodemon, use `npm start`.

The server connects to MongoDB before it starts listening. If the connection fails, check the URI, database credentials, and—when using Atlas—the cluster's network access settings.

## API endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/` | Welcome message |
| `GET` | `/books` | List books |
| `GET` | `/books/:id` | Get a book by MongoDB ID |
| `POST` | `/books` | Add a book |
| `PUT` | `/books/:id` | Update a book |
| `DELETE` | `/books/:id` | Delete a book |
| `GET` | `/books/issued/report` | Get the issued-book report |
| `GET` | `/users` | List users |
| `GET` | `/users/:id` | Get a user by MongoDB ID |
| `POST` | `/users` | Add a user |
| `PUT` | `/users/:id` | Update a user |
| `DELETE` | `/users/:id` | Delete a user |
| `GET` | `/users/subscriptions/:id` | Get subscription and return details |

Send `Content-Type: application/json` with `POST` and `PUT` requests. The request body must contain a `data` object. For example, to add a book:

```json
{
  "data": {
    "name": "The Hobbit",
    "author": "J. R. R. Tolkien",
    "genre": "Fantasy",
    "price": "12.99",
    "publisher": "Allen & Unwin",
    "booksCount": "5"
  }
}
```

For updates, include only the fields to change inside `data`:

```json
{
  "data": {
    "booksCount": "8"
  }
}
```

## Project structure

```text
controllers/  Request handlers and application logic
data/         Sample JSON data
dtos/         Issued-book response DTO
models/       Mongoose models
routes/       Express API routes
dbConfig.js   MongoDB connection
index.js      Express app and server startup
```

The API reads and writes records through MongoDB models. The JSON files in `data/` are sample data and are not the API's live storage.
