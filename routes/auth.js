const express= require('express')
const User =require('../models/User')
const bcrypt=require('bcryptjs')
const jwt = require('jsonwebtoken')

const router= express.Router()
// const router = express.Router()
// Instead of defining routes directly on app, you create a mini router.
//  This keeps your code organized — all auth routes live in routes/auth.js, 
// not cluttering server.js.
router.post('/signup', async (req, res) => {
  // async is needed because database operations take time — lets us use await inside

try {
    const { name, email, password } = req.body
    // destructuring — pulls name, email, password out of req.body in one line
    // instead of writing req.body.name, req.body.email etc.

    // Search the database for a user with the matching email
    // await is used because database calls take time — we wait for the result
    // findOne returns the first matching document, or null if nothing found
    const existingUser = await User.findOne({ email: email })

    // If a user was found, stop here and send an error response
    // status(400) means "bad request" — the user already exists
    if (existingUser) {
    return res.status(400).json({ message: "User already exists" })
    }
    // bcrypt.hash() takes two things:
    // 1. the plain text password from req.body
    // 2. salt rounds — 10 is the standard. Higher = more secure but slower.
    // Salt rounds means how many times the hashing algorithm runs.
    // The result is a long scrambled string like "$2b$10$xJ8z..."
    const hashedPassword = await bcrypt.hash(password, 10)
    // At signup → password gets hashed and stored.
    // At login → typed password goes through the same hashing 
    // process using the same salt that's stored inside the hash, 
    // then compares the result with the stored hash.
    // Same process, same salt, same result = login success.

    // Create a new User document with the hashed password
    // We never store the plain text password — always the hash
    const newUser = new User({
    name: name,
    email: email,
    password: hashedPassword // hashed password, not the original
    })

    // save() stores the document in MongoDB
    // await because it takes time
    await newUser.save()

    // Send back a success response
    // status(201) means "something was successfully created"
    res.status(201).json({ message: "User created successfully" })


        
  } catch (err) {
    // if anything above fails, this runs instead of crashing
    // status(500) means "something went wrong on the server"
    res.status(500).json({ message: "Server error", error: err.message })
  }
})
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body
    // get email and password from request body

    // find user by email in database
    // if not found, findOne returns null
    const user = await User.findOne({ email: email })
    if (!user) {
      return res.status(400).json({ message: "User not found" })
    }

    // bcrypt.compare() takes the typed password and the stored hash
    // it returns true if they match, false if they don't
    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" })
    }
    // jwt.sign() creates a token with two things:
    // 1. payload — data you want to store inside the token (we store the user's id)
    // 2. secret — used to sign the token so it can't be faked
    // 3. options — expiresIn means the token expires after 7 days
    const token = jwt.sign(
    { userId: user._id },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
    )
    // Why store only user._id in the token? You don't want to store sensitive data like email or password inside the token — just enough to identify the user
    // send the token back to the frontend
    res.status(200).json({ message: "Login successful", token: token })
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message })
  }
})
// router.post('/signup', (req, res) => {})
// This means: "when someone sends a POST request to /signup, run this function".
//  The function receives req (the incoming request — body, headers etc.) 
// and res (what you send back).


module.exports = router
// module.exports = router
// Makes this router available to import in server.js.