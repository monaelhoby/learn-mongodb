const appError = require("../utils/errorApp")


const allowedTo = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.currentUSer.role)) {
            next(appError.create("this Role is not authorized", 401))
        }
    }

}

module.exports = allowedTo