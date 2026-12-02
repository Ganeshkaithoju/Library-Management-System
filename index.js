const express = require('express');
const {users} = require("./data/users")
const dotenv = require("dotenv")


// importing the routes from the routes folder
const usersRouter = require("./routes/users")
const booksRouter = require("./routes/books")

// configuring the dotenv
dotenv.config()

// import database connection file
const { connectToMongoDB } = require("./dbConfig")

// configuring the express app
const app = express();

// initializing the port number
const PORT=8081;

// using the middleware
app.use(express.json());

// creating the get request
app.get('/',(req,res)=>{
    res.status(200).json({
        message:"Home Page, Welcome to the Library Management System"
    })
})

app.use("/users",usersRouter)
app.use("/books",booksRouter)



async function startServer() {
    await connectToMongoDB();
    app.listen(PORT,()=>{
        console.log(`The server is running on the port ${PORT} link http://localhost:${PORT}`);
    })
}

startServer().catch((error) => {
    console.error('Failed to start server:', error);
    process.exitCode = 1;
});