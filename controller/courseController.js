
const { validationResult } = require('express-validator');

const Course = require("../models/course.model")
const httpStatus = require("../utils/httpStatusText");
const asyncWrapperCatchErr = require('../middleware/asyncWrapperCatchErr');
const errorApp = require('../utils/errorApp');


const getAllCourses = asyncWrapperCatchErr(async (req, res) => {
    const query = req.query
    const limit = query.limit || 10
    const page = query.page || 1
    const skip = (page - 1) * limit
    const courses = await Course.find({}, { "__v": false }).limit(limit).skip(skip)
    res.json({ status: httpStatus.SUCCESS, courses })
})


const getCourse = asyncWrapperCatchErr(
    async (req, res, next) => {
        const course = await Course.findById(req.params.courseId)
        if (!course) {
            const error = errorApp.create("no course found", 404, httpStatus.FAIL)
            return next(error)
            // return res.status(404).json({ status: httpStatus.FAIL, data: { course: "no course" } })
        }
        return res.json({ status: httpStatus.SUCCESS, course })
    }
)


const postNewCourse = asyncWrapperCatchErr(async (req, res, next) => {
    const error = validationResult(req);
    if (!error.isEmpty()) {
        const errors = errorApp.create(error.array(), 404, httpStatus.FAIL)
        return next(errors)
        // return res.status(400).json({ status: httpStatus.ERROR, data: error.array() })
    } else {
        const course = await new Course(req.body)
        await course.save()
        res.status(201).json({ status: httpStatus.SUCCESS, data: course })
    }

})

const updateCourse = asyncWrapperCatchErr(async (req, res) => {
    const courseId = req.params.courseId
    const updatedCourse = await Course.updateOne({ _id: courseId }, { $set: { ...req.body } })
    return res.status(200).json({ status: httpStatus.SUCCESS, data: updatedCourse })
})

const deleteCourse = asyncWrapperCatchErr(async (req, res) => {
    const courseId = req.params.courseId
    const deletedCourse = await Course.deleteOne({ _id: courseId })
    res.status(200).json({ status: httpStatus.SUCCESS, data: null })
})


module.exports = {
    getAllCourses,
    getCourse,
    postNewCourse,
    updateCourse,
    deleteCourse
}