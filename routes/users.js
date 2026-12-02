const express = require("express");
const {users} = require("../data/users.json");
const { getAllUsers, getUserById, addNewUser, updateUserById, deleteUserById, getSubscriptionDetailsById } = require("../controllers/userController");

const router = express.Router();

/**
 * @route: /users
 * @method: GET
 * @description: This is the get request to retrieve all the users data
 * @access: Public
 * @parameters: No parameters
 */
router.get('/', getAllUsers)

/**
 * @route: /users/:id
 * @method: GET
 * @description: This is the get request used to retrieve the specific user by id
 * @access: Public
 * @parameters: id
 */
router.get('/:id', getUserById)

/**
 * @route: /users
 * @method: POST
 * @description: This is the post request to create/register a new user
 * @access: Public
 * @parameters: No parameters
 */
router.post('/', addNewUser)


/**
 * @route: /users/:id
 * @method: PUT
 * @description: This is the put request used to update specific user by their id
 * @access: Public
 * @parameters: id
 */
router.put('/:id', updateUserById)

/**
 * @route: /users/:id
 * @method: DELETE
 * @description: This is the delete request for the users by id to delete
 * @access: Public
 * @parameters: id
 */
router.delete('/:id', deleteUserById)

/**
 * @route: /users/subscriptions/:id
 * @method: GET
 * @description: This is the get request to retrieve the subscription of the user by id
 * @access: Public
 * @parameters: id
 */
router.get('/subscriptions/:id', getSubscriptionDetailsById)


module.exports = router;