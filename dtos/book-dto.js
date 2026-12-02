// Data Transfer Object

class IssuedBook {
    _id;
    name;
    author;
    genre;
    price;
    publisher;
    issuedBy;
    issuedDate;
    returnDate;

    constructor(user) {
        this._id = user.isssuedBook._id;
        this.name = user.isssuedBook.name;
        this.author = user.isssuedBook.author;
        this.genre = user.isssuedBook.genre;
        this.price = user.isssuedBook.price;
        this.publisher = user.isssuedBook.publisher;
        this.issuedBy = user.name;
        this.issuedDate = user.issuedDate;
        this.returnDate = user.returnDate;
    }
}

module.exports = IssuedBook;