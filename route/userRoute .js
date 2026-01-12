const express = require('express')
const multer = require('multer')


// to save image in our machine
const diskStorage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "upload")
    },
    filename: (req, file, cb) => {
        const extension = file.mimetype.split("/")[1]
        cb(null, `user-${Date.now()}.${extension}`)
    },
})

// to accept only image
const fileFilter = (req, file, cb) => {
    const imageType = file.mimetype.split("/")[0]
    if (imageType === "image") {
        return cb(null, true)
    } else {
        cb(errorApp.create("file must be image", 400), false)
    }
}
const upload = multer({ storage: diskStorage, fileFilter })




const controller = require('../controller/userController');
const verifyToken = require("../middleware/verifyToken")
const errorApp = require('../utils/errorApp')


const router = express.Router()


router.route('/').get(verifyToken, controller.getAllUser)

router.route('/register').post(upload.single('avatar'), controller.register)

router.route('/login').post(controller.login)



module.exports = router