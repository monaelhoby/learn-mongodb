require("dotenv").config()
const cors = require("cors")
const path = require('path')
const express = require('express')
const mongoose = require("mongoose")


const coursesRouter = require('./route/courseRoute')
const userRouter = require('./route/userRoute ')
const httpStatus = require("./utils/httpStatusText")


const url = process.env.MONGO_URL

const app = express()

app.use(express.json())
app.use(cors())

app.use('/api/courses', coursesRouter)
app.use('/api/users', userRouter)
app.use('/api/upload', express.static(path.join(__dirname, 'upload')))

//handel error for notfound url
app.use((req, res, next) => {
    res.status(400).json({ status: httpStatus.ERROR, message: "invalid this source not found" })
    next()
})

//global error handler
app.use((error, req, res, next) => {
    res.status(error.statusCode || 500).json({ status: error.statusText || "Error", code: error.statusCode || 500, message: error.message })
})

mongoose.connect(url).then(() => console.log("mongoose connected"))

app.listen(4000, () => { console.log("hello world") })