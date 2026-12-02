const userModel = require('./user-model');
const bookModel = require('./book-model');

module.exports = {
    userModel,
    bookModel
}

// This file is used to export the models to be used in the controllers and routes.
// It is a good practice to keep all the models in one file and export them from here.