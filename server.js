const dns = require('dns')
dns.setServers(['8.8.8.8', '8.8.4.4'])
const express = require('express')
const mongoose = require('mongoose')
const dotenv = require('dotenv')
const authRoutes = require('./routes/auth')
const userRoutes = require('./routes/user')
const cors = require('cors')

dotenv.config()//  — activates your .env file so process.env works

const app = express()
// express() returns an app object that has all the methods you need
//  — app.get(), app.post(), app.listen() etc. It's basically your server instance.
app.use(express.json()) //  — lets your server read JSON from request bodies
app.use(cors())
app.use('/api/auth', authRoutes)
app.use('/api/user', userRoutes)

mongoose.connect(process.env.MONGO_URI)
  .then(() => {console.log("connected to db")})
  .catch((err) => {console.log(err)})
// mongoose.connect(/* your URI from .env */)
//   .then(() => /* log something */)
//   .catch((err) => /* log the error */)
// Now in server.js, use mongoose.connect() to connect to your database.
//  It takes process.env.MONGO_URI as the argument and returns a promise
//   — so use .then() and .catch() to log success or error.

app.listen(process.env.PORT || 5000, () => {
    console.log("server running on port 5000")
})
// What app.listen() does:
// It starts your server and tells it to "listen" for incoming requests on that port.
//  The callback function runs once when the server is ready
//  — that's why you put the console.log there.