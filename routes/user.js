const express = require('express')
const router = express.Router()
const authMiddleware = require('../middleware/authMiddleware')
const User = require('../models/User')

// authMiddleware runs first — if token is invalid it never reaches the callback
// if token is valid, req.user contains the decoded payload { userId: ... }
router.get('/profile', authMiddleware, async (req, res) => {
  try {
    // find the user by the id we stored in the token
    // .select('-password') means return everything EXCEPT the password field
    const user = await User.findById(req.user.userId).select('-password')
    
    res.status(200).json(user)
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message })
  }
})

module.exports = router

// Why .select('-password')? You never want to send the password hash back to the frontend — even hashed. The - means exclude this field.