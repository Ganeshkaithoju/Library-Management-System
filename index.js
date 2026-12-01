const express = require('express');

// configuring the express app
const app = express();

// initializing the port number
const PORT=8081;

// using the middleware
app.use(express.json());

// creating the get request
app.get('/',(req,res)=>{
    res.status(200).json({
        message:"Welcome to the Library Management System"
    })
})

// app.all('/*',(req,res)=>{
//     res.status(404).json({
//         message:"The page you are looking for is not found"
//     })
// }) 

// Creating the lister
app.listen(PORT,()=>{
    console.log(`The server is running on the port ${PORT} link http://localhost:${PORT}`);
})