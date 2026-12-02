const {bookModel, userModel} = require('../models');


exports.getAllUsers = async (req, res) => {
    const users = await userModel.find();

    if(!users || users.length === 0) {
        return res.status(404).json({
            success: false,
            message: "No users found"
        })
        }
    res.status(200).json({
        success: true,
        message: "Users fetched successfully",
        data: users
    })
}


exports.getUserById = async (req, res) => {
    const {id} = req.params;
    const user = await userModel.findById(id);

    if(!user){
        return res.status(404).json({
            success: false,
            message: "User Not Found for id: {id}"
        })
    }
    res.status(200).json({
        success: true,
        data: user
    })
}


exports.addNewUser = async (req, res) => {
    const {data} = req.body;

    if(!data || Object.keys(data).length === 0){
        return res.status(400).json({
            success: false,
            message: "Please provide the data to add a new user"
        })
    }

    await userModel.create(data);

    // single updated user
    // res.status(201).json({
    //     success: true,
    //     message: "User added successfully",
    //     data: data
    // })
    const users = await userModel.find();
    res.status(201).json({
        success: true,
        message: "User added successfully",
        data: users
    })
}


exports.updateUserById = async (req, res) => {
    const {id} = req.params;
    const {data} = req.body;

    if(!data || Object.keys(data).length === 0){
        return res.status(400).json({
            success: false,
            message: "Please provide the data to update a user"
        })
    }

    const updatedUser = await userModel.findByIdAndUpdate(id, data, {new: true});

    if(!updatedUser){
        return res.status(404).json({
            success: false,
            message: "User not found"
        })
    }
    res.status(200).json({
        success: true,
        message: "User updated successfully",
        data: updatedUser
    })
}


exports.deleteUserById = async (req,res)=>{
    const {id} = req.params;

    const delUser = await userModel.findById(id);
    if(!delUser){
        return res.status(404).json({
            success: false,
            message: "User not found"
        })
    }

    const deleted= await userModel.findByIdAndDelete(id);

    res.status(200).json({
        success: true,
        message: "User deleted successfully",
        data: deleted
    })
}


// router.get('/subscriptions/:id', (req,res)=>{
//     const {id} = req.params;
//     // method-1
//     const userIndex = users.findIndex((each)=>each.id === id);
//     if(userIndex === -1){
//         return res.status(404).json({
//             success: false,
//             message: `User Not Found for id: ${id}`
//             })
//     }
//     const user = users[userIndex];
//     // method-2 
//     // const user = users.find((each)=>each.id === id);
//     // if(!user){
//     //     return res.status(404).json({
//     //         success: false,
//     //         message: `User Not Found for id: ${id}`
//     //         })
//     // }

//     // return the subscription of the user

//     const getDateInDays = (data = '')=>{
//         let date;
//         if(data){
//             date = new Date(data);
//         }else{
//             date = new Date();
//         }
//         let days = Math.floor(date/(1000*60*60*24));
//         return days;
//     }

//     const subscriptionType = (date) => {
//         let sub_date;
//         if(user.subscriptionType === 'Basic'){
//             sub_date = date + 90
//         }else if(user.subscriptionType === 'Standard'){
//             sub_date = date + 180
//         }else if(user.subscriptionType === 'Premium'){
//             sub_date = date + 365
//         }
//         return sub_date;
//     }

//     // Subscription Expiration Calculation
//     // January 1, 1970 UTC // milliseconds

//     let returnDate = getDateInDays(user.returnDate);
//     let currentDate = getDateInDays();
//     let subscriptionDate = getDateInDays(user.subscriptionDate);
//     let subscriptionExpiration = subscriptionType(subscriptionDate);

//     const data = {
//         ...user,
//         subscriptionExpired: subscriptionExpiration < currentDate,
//         subscriptionDaysLeft: subscriptionExpiration - currentDate,
//         daysLeftForExpiration: subscriptionExpiration - currentDate,
//         returnDate: returnDate < currentDate ? "Book is overdue": returnDate,
//         fine: returnDate < currentDate ? subscriptionExpiration <= currentDate ? 200 : 100 : 0
//     }
//     res.status(200).json({
//         success: true,
//         data: data,
//         message: "User retrieved successfully"
//     })
// })

exports.getSubscriptionDetailsById = async (req, res) => {
    const {id} = req.params;
    const user = await userModel.findById(id);

    if(!user){
        return res.status(404).json({
            success: false,
            message: `User Not Found for id: ${id}`
            })
    }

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

    const currentDate = getDateInDays();
    const subscriptionExpiration = getDateInDays(user.subscriptionDate);
    const returnDate = getDateInDays(user.returnDate);

    const data = {
        subscriptionType: user.subscriptionType,
        subscriptionDaysLeft: subscriptionExpiration - currentDate,
        daysLeftForExpiration: subscriptionExpiration - currentDate,
        daysLeftForReturn: returnDate - currentDate,
        subscriptionExpired: subscriptionExpiration < currentDate,
        returnDate: returnDate < currentDate ? "Book is overdue" : returnDate,
        fine: returnDate < currentDate ? (subscriptionExpiration <= currentDate ? 200 : 100) : 0
    }

    res.status(200).json({
        success: true,
        data: data,
        message: "User retrieved successfully"
    })
}