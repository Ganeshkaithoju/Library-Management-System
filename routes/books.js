const express = require("express");
const {books} = require("../data/books.json");
const {users} = require("../data/users.json");
const router = express.Router();

/**
 * @route: /books
 * @method: GET
 * @description: This is the get request to retrieve all the books data
 * @access: Public
 * @parameters: No parameters
 */
router.get('/',(req,res)=>{
    res.status(200).json({
        success: true,
        data: books
    })
})


/**
 * @route: /books/:id
 * @method: GET
 * @description: This is the get request used to retrieve the specific book by id
 * @access: Public
 * @parameters: id
 */
router.get('/:id',(req,res)=>{
    const {id} = req.params;
    book = books.find((book)=>book.id === id);
    if(!book){
        return res.status(404).json({
            success: false,
            message: "No Book Found With The Given Id"
        })
    }
    res.status(200).json({
        success: true,
        data: book
    })
})

/**
 * @route: /books
 * @method: POST
 * @description: This is the post request to create/register a new book
 * @access: Public
 * @parameters: No parameters
 */
router.post('/',(req,res)=>{

    // creating the new user records
    const newBook = {
        id: req.body.id,
        name: req.body.name,
        author: req.body.author,
        genre: req.body.genre,
        price: req.body.price,
        publisher: req.body.publisher,
        booksCount: req.body.booksCount
    }
    // Verifying if the book is already exists || all the required fields provided || user created successfully
    if(newBook.id && newBook.name && newBook.author && newBook.genre && newBook.price && newBook.publisher && newBook.booksCount){
        // checking if the book is already exists
        if(books.find((book) => book.id === newBook.id)){
            return res.status(400).json({
                success: false,
                message: `Book with this id: ${newBook.id} already exists`
            })
        }
        // new book added to the books array
        books.push(newBook);
        res.status(201).json({
            success: true,
            data: newBook,
            message: "Book created successfully"    
        })
    }// insufficient data to register the book
    else{
        return res.status(400).json({
            success: false,
            message: "Please provide all the required fields"
        })
    }
})

/**
 * @route: /books/:id
 * @method: PUT
 * @description: This is the put request used to update specific book by their id
 * @access: Public
 * @parameters: id
 */
router.put('/:id',(req,res)=>{
    const {id} = req.params;
    const {data} = req.body;

    const bookIndex = books.findIndex((each)=>each.id === id);
    if(bookIndex === -1){
        return res.status(404).json({
            success: false,
            message: `book with id: ${id} not found`
        })
    }

    const updatedBook = {...books[bookIndex], ...data};
    books[bookIndex] = updatedBook;

    res.status(200).json({
        success: true,
        data: updatedBook,
        message: "Book updated successfully"
    })
})

/**
 * @route: /books/:id
 * @method: DELETE
 * @description: This is the delete request for the book by id to delete
 * @access: Public
 * @parameters: id
 */
router.delete('/:id', (req,res)=>{
    const {id} = req.params;
    // method-1
    const bookIndex = books.findIndex((each)=>each.id === id);
    if(bookIndex === -1){
        return res.status(404).json({
            success: false,
            message: `Book with id: ${id} not found`
        })
    }
    // If user found, find the index of the book and delete it from the array
    const deletedBook = books.splice(bookIndex,1);

    // method-2 using filter
    // const deletedBook = books.filter((each)=>each.id !== id);

    // return the deleted book
    res.status(200).json({
        success: true,
        data: deletedBook,
        message: "Book deleted successfully"
    })
})

/**
* @route: /books/issued
* @method: GET
* @description: Retrieve issue status, remaining stock, and borrower details for each book.
* @access: Public
* @parameters: no parameters
*/
router.get('/issued/report', (req,res)=>{
    const issuedBooks = books.map((book)=>{
        const borrowers = users
            .filter((user)=>user.issuedBook === book.id)
            .map((user)=>({
                userId: user.id,
                name: `${user.name} ${user.surname}`,
                issuedDate: user.issuedDate,
                returnDate: user.returnDate
            }));
        const issuedCount = borrowers.length;
        const bookCount = Number(book.booksCount);

        return {
            issued: issuedCount > 0 ? "yes" : "no",
            bookId: book.id,
            bookName: book.name,
            author: book.author,
            bookCount,
            remainingBooks: bookCount - issuedCount,
            issuedTo: borrowers
        }
    });

    res.status(200).json({
        success: true,
        data: issuedBooks
    })
})

module.exports = router;