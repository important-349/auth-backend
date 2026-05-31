// Here's what it needs to do:

// Read the token from the Authorization header
// If no token — block the request
// If token exists — verify it using jwt.verify()
// If valid — attach the user info to req and call next()
// If invalid — block the request

const jwt = require('jsonwebtoken')

const authMiddleware = (req, res, next) => {
  // get the Authorization header — looks like "Bearer <token>"
  const authHeader = req.headers.authorization

  // if no header found, block the request
  if (!authHeader) {
    return res.status(401).json({ message: "No token provided" })
  }

  // split "Bearer <token>" and take the second part — the actual token
  const token = authHeader.split(' ')[1]

  try {
    // jwt.verify() checks if the token is valid and not expired
    // if valid, it returns the payload we stored — { userId: ... }
    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    // attach the decoded payload to req so the route can use it
    req.user = decoded

    // everything is fine — move to the route
    next()
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" })
  }
}

module.exports = authMiddleware