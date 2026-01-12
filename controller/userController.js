const bcrypt = require('bcryptjs')


const asyncWrapperCatchErr = require("../middleware/asyncWrapperCatchErr")
const User = require("../models/user.modal")
const httpStatus = require("../utils/httpStatusText")
const errorApp = require("../utils/errorApp");
const generateJWT = require('../utils/generateJWT');


const getAllUser = asyncWrapperCatchErr(async (req, res) => {
    const query = req.query
    const limit = query.limit || 10
    const page = query.page || 1
    const skip = (page - 1) * limit
    const users = await User.find({}, { "__v": false, password: false }).limit(limit).skip(skip)
    res.json({ status: httpStatus.SUCCESS, data: users })
})

const register = asyncWrapperCatchErr(async (req, res, next) => {
    const { firstName, lastName, email, password, role, avatar } = req.body
    const hashedPassword = await bcrypt.hash(password, 10)

    const oldUser = await User.findOne({ email: email });

    if (oldUser) {
        const error = errorApp.create('user already exists', 400, httpStatus.FAIL)
        return next(error);
    }

    const newUser = new User({ firstName, lastName, email, password: hashedPassword, role, avatar: req.file.filename })

    //generate jwt

    const token = await generateJWT({ email: email, id: newUser._id, role: newUser.role });

    newUser.token = token

    const user = await newUser.save()
    res.status(201).json({ status: httpStatus.SUCCESS, data: user })
})


const login = asyncWrapperCatchErr(async (req, res, next) => {
    const { email, password } = req.body

    if (!email || !password) {
        const error = errorApp.create("email and password required", 400, httpStatus.FAIL)
        return next(error)
    }
    const user = await User.findOne({ email: email })

    if (!user) {
        const error = errorApp.create("user not found", 400, httpStatus.FAIL)
        return next(error)
    }
    const matchedPassword = await bcrypt.compare(password, user.password)


    if (user && matchedPassword) {
        const token = await generateJWT({ email: user.email, id: user._id, role: user.role });
        res.status(200).json({ status: httpStatus.SUCCESS, code: 200, data: { token } })
    } else {
        const error = errorApp.create("email or password not correct", 400, httpStatus.FAIL)
        return next(error)
    }
})


module.exports = {
    getAllUser,
    register,
    login
}