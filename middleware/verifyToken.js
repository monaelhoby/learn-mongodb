
const jwt = require('jsonwebtoken');

const errorApp = require("../utils/errorApp")
const httpStatus = require("../utils/httpStatusText")

const VerifyToken = (req, res, next) => {
    const authorizedHeader = req.headers['authorization'] || req.headers['Authorization']
    const token = authorizedHeader?.split(' ')[1]
    if (!authorizedHeader) {
        const error = errorApp.create("token is required", 401, httpStatus.ERROR)
        return next(error)
    }
    try {
        const currentUSer = jwt.verify(token, process.env.JWT_SECRET_KEY)
        req.currentUSer = currentUSer
        next()
    } catch (err) {
        const error = errorApp.create("invalid token", 401, httpStatus.ERROR)
        return next(error)
    }
}

module.exports = VerifyToken