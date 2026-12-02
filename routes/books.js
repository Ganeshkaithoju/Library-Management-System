const express = require("express");
const {books} = require("../data/books.json");
const {users} = require("../data/users.json");

const {userModel,bookModel} = require("../models");
const { getAllBooks, getBookById, getAllIssuedBooks, addNewBook, updateBookById, deleteBookById } = require("../controllers/bookController");

const router = express.Router();

/**
 * @route: /books
 * @method: GET
 * @description: This is the get request to retrieve all the books data
 * @access: Public
 * @parameters: No parameters
 */
router.get('/', getAllBooks)


/**
 * @route: /books/:id
 * @method: GET
 * @description: This is the get request used to retrieve the specific book by id
 * @access: Public
 * @parameters: id
 */
router.get('/:id', getBookById)

/**
 * @route: /books
 * @method: POST
 * @description: This is the post request to create/register a new book
 * @access: Public
 * @parameters: No parameters
 */
router.post('/', addNewBook)

/**
 * @route: /books/:id
 * @method: PUT
 * @description: This is the put request used to update specific book by their id
 * @access: Public
 * @parameters: id
 */
router.put('/:id',updateBookById)

/**
 * @route: /books/:id
 * @method: DELETE
 * @description: This is the delete request for the book by id to delete
 * @access: Public
 * @parameters: id
 */
router.delete('/:id', deleteBookById)

/**
* @route: /books/issued
* @method: GET
* @description: Retrieve issue status, remaining stock, and borrower details for each book.
* @access: Public
* @parameters: no parameters
*/
router.get('/issued/report', getAllIssuedBooks);

module.exports = router;