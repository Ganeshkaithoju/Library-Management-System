const {bookModel, userModel} = require('../models');
const { IssuedBook } = require('../dtos/book-dto');


exports.getAllBooks = async (req, res) => {
    const books = await bookModel.find();

    if(books.length === 0) {
        return res.status(404).json({
            success: false,
            message: "No books found"
        })
        }
    res.status(200).json({
        success: true,
        message: "Books fetched successfully",
        data: books
    })
}


exports.getBookById = async (req, res) => {
    const {id} = req.params;
    const book = await bookModel.findById(id);

    if(!book){
        return res.status(404).json({
            success: false,
            message: "Book Not Found for id: {id}"
        })
    }
    res.status(200).json({
        success: true,
        data: book
    })
}


exports.addNewBook = async (req, res) => {
    const {data} = req.body;

    if(!data || Object.keys(data).length === 0){
        return res.status(400).json({
            success: false,
            message: "Please provide the data to add a new book"
        })
    }

    await bookModel.create(data);

    // single updated book
    // res.status(201).json({
    //     success: true,
    //     message: "Book added successfully",
    //     data: data
    // })
    const books = await bookModel.find();
    res.status(201).json({
        success: true,
        message: "Book added successfully",
        data: books
    })
}


exports.updateBookById = async (req, res) => {
    const {id} = req.params;
    const {data} = req.body;

    if(!data || Object.keys(data).length === 0){
        return res.status(400).json({
            success: false,
            message: "Please provide the data to update a book"
        })
    }

    const updatedBook = await bookModel.findByIdAndUpdate(id, data, {new: true});

    if(!updatedBook){
        return res.status(404).json({
            success: false,
            message: "Book not found"
        })
    }
    res.status(200).json({
        success: true,
        message: "Book updated successfully",
        data: updatedBook
    })
}

/**
* @route: /books/issued
* @method: GET
* @description: Retrieve issue status, remaining stock, and borrower details for each book.
* @access: Public
* @parameters: no parameters
*/
/**router.get('/issued/report', (req,res)=>{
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
*/

exports.getAllIssuedBooks = async (req,res)=>{
    const users = await userModel.find({
        issuedBook: {$exists: true}
    }).populate("issuedBook")


    const issuedBooks = users.map((each)=>{
        return new IssuedBook(each)
    })

    if(issuedBooks.length === 0){
        return res.status(404).json({
            success: false,
            message: "No books issued"
        })
    }
    res.status(200).json({
        success: true,
        data: issuedBooks
    });
    
}

exports.deleteBookById = async (req,res)=>{
    const {id} = req.params;

    const delBook = await bookModel.findById(id);
    if(!delBook){
        return res.status(404).json({
            success: false,
            message: "Book not found"
        })
    }

    const deleted= await bookModel.findByIdAndDelete(id);

    res.status(200).json({
        success: true,
        message: "Book deleted successfully",
        data: deleted
    })
}