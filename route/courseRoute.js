const express = require('express')


const userRoles = require("../utils/uerRole")
const allowedTo = require("../middleware/allowedTo")
const VerifyToken = require('../middleware/verifyToken');
const controller = require('../controller/courseController');
const { validateData } = require('../middleware/validateCourse');


const router = express.Router()


router.route('/').get(controller.getAllCourses)

router.route('/').post(VerifyToken, validateData(),
    controller.postNewCourse)

router.route('/:courseId')
    .get(controller.getCourse)
    .patch(controller.updateCourse)
    .delete(VerifyToken, allowedTo(userRoles.ADMIN, userRoles.MANAGER), controller.deleteCourse)

module.exports = router