const mongoose = require('mongoose')

const userSchema= new mongoose.Schema({ 
    name : { type: String, required: true },
    email:{ type: String, required: true },
    password:{ type: String, required: true }
 });

 // Schema defines the structure of a User document in MongoDB
 const User = mongoose.model('User', userSchema)
module.exports = User
// mongoose.model() takes two things:
// 1. The name — 'User' — Mongoose uses this to create a collection in MongoDB.
//    It automatically lowercases and pluralizes it, so 'User' becomes 'users' collection.
// 2. The schema — userSchema — so it knows what shape each document should have.

// The result is a Model — an object you can use to interact with that collection.
// User.create() to insert, User.findOne() to search, User.findByIdAndUpdate() to update

// Think of the schema as a blueprint and the model as the tool to work with the database.