const express = require("express");
const {users} = require("../data/users.json");

const router = express.Router();

/**
 * @route: /users
 * @method: GET
 * @description: This is the get request to retrieve all the users data
 * @access: Public
 * @parameters: No parameters
 */
router.get('/',(req,res)=>{
    res.status(200).json({
        success: true,
        data: users
    })
})

/**
 * @route: /users/:id
 * @method: GET
 * @description: This is the get request used to retrieve the specific user by id
 * @access: Public
 * @parameters: id
 */
router.get('/:id',(req,res)=>{
    const {id} = req.params;
    user = users.find((user)=>user.id === id);
    if(!user){
        return res.status(404).json({
            success: false,
            message: "No user exist with the given id"
        })
    }
    res.status(200).json({
        success: true,
        data: user
    })
})

/**
 * @route: /users
 * @method: POST
 * @description: This is the post request to create/register a new user
 * @access: Public
 * @parameters: No parameters
 */
router.post('/',(req,res)=>{
    // creating the new user records
    const newUser = {
        id: req.body.id,
        name: req.body.name,
        surname: req.body.surname,
        email: req.body.email,
        issuedBook: req.body.issuedBook || null,
        issuedDate: req.body.issuedDate || null,
        returnDate: req.body.returnDate || null,
        subscriptionType: req.body.subscriptionType,
        subscriptionDate: req.body.subscriptionDate
    }

    // verifying if the id is already exists || all the required fields provided || user created successfully
    if(newUser.id && newUser.name && newUser.surname && newUser.email && newUser.subscriptionType && newUser.subscriptionDate){
        // if user exists
        if(users.find((user) => user.id === newUser.id)){
            return res.status(400).json({
                success: false,
                message: `User with this id: ${newUser.id} already exists`
            })
        }
        // new user
        users.push(newUser)
        res.status(201).json({
            success: true,
            data: newUser,
            message: "User created successfully"    
        })
    
    }// insufficient data to register the user
    else{
        return res.status(400).json({
            success: false,
            message: "Please provide all the required fields"
        })
    }
})

/**
 * @route: /users/:id
 * @method: PUT
 * @description: This is the put request used to update specific user by their id
 * @access: Public
 * @parameters: id
 */
router.put('/:id',(req,res)=>{
    const {id} = req.params;
    const {data} = req.body;

    const userIndex = users.findIndex((each)=>each.id === id);
    if(userIndex === -1){
        return res.status(404).json({
            success: false,
            message: `User with id: ${id} not found`
        })
    }

    const updatedUser = {...users[userIndex], ...data};
    users[userIndex] = updatedUser;

    res.status(200).json({
        success: true,
        data: updatedUser,
        message: "User updated successfully"
    })
})

/**
 * @route: /users/:id
 * @method: DELETE
 * @description: This is the delete request for the users by id to delete
 * @access: Public
 * @parameters: id
 */
router.delete('/:id', (req,res)=>{
    const {id} = req.params;
    // method-1
    const userIndex = users.findIndex((each)=>each.id === id);
    if(userIndex === -1){
        return res.status(404).json({
            success: false,
            message: `User with id: ${id} not found`
        })
    }
    // If user found, find the index of the user and delete it from the array
    const deletedUser = users.splice(userIndex,1);

    // method-2 using filter
    // const deletedUser = users.filter((each)=>each.id !== id);

    // return the deleted user
    res.status(200).json({
        success: true,
        data: deletedUser,
        message: "User deleted successfully"
    })
})

/**
 * @route: /users/subscriptions/:id
 * @method: GET
 * @description: This is the get request to retrieve the subscription of the user by id
 * @access: Public
 * @parameters: id
 */
router.get('/subscriptions/:id', (req,res)=>{
    const {id} = req.params;
    // method-1
    const userIndex = users.findIndex((each)=>each.id === id);
    if(userIndex === -1){
        return res.status(404).json({
            success: false,
            message: `User Not Found for id: ${id}`
            })
    }
    const user = users[userIndex];
    // method-2 
    // const user = users.find((each)=>each.id === id);
    // if(!user){
    //     return res.status(404).json({
    //         success: false,
    //         message: `User Not Found for id: ${id}`
    //         })
    // }

    // return the subscription of the user

    const getDateInDays = (data = '')=>{
        let date;
        if(data){
            date = new Date(data);
        }else{
            date = new Date();
        }
        let days = Math.floor(date/(1000*60*60*24));
        return days;
    }

    const subscriptionType = (date) => {
        let sub_date;
        if(user.subscriptionType === 'Basic'){
            sub_date = date + 90
        }else if(user.subscriptionType === 'Standard'){
            sub_date = date + 180
        }else if(user.subscriptionType === 'Premium'){
            sub_date = date + 365
        }
        return sub_date;
    }

    // Subscription Expiration Calculation
    // January 1, 1970 UTC // milliseconds

    let returnDate = getDateInDays(user.returnDate);
    let currentDate = getDateInDays();
    let subscriptionDate = getDateInDays(user.subscriptionDate);
    let subscriptionExpiration = subscriptionType(subscriptionDate);

    const data = {
        ...user,
        subscriptionExpired: subscriptionExpiration < currentDate,
        subscriptionDaysLeft: subscriptionExpiration - currentDate,
        daysLeftForExpiration: subscriptionExpiration - currentDate,
        returnDate: returnDate < currentDate ? "Book is overdue": returnDate,
        fine: returnDate < currentDate ? subscriptionExpiration <= currentDate ? 200 : 100 : 0
    }
    res.status(200).json({
        success: true,
        data: data,
        message: "User retrieved successfully"
    })
})


module.exports = router;