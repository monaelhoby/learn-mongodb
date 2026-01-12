
const mongoose = require("mongoose")
const validator = require("validator")

const userRole = require("../utils/uerRole")

const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true
    },
    lastName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        validate: [validator.isEmail, "feild must be email"]
    },
    password: {
        type: String,
        required: true
    },
    token: {
        type: String
    },
    role: {
        type: String,
        enum: Object.values(userRole),
        default: userRole.USER
    },
    avatar: {
        type: String,
        default: 'upload/avatar.png'
    }
})


module.exports = mongoose.model("User", userSchema)
