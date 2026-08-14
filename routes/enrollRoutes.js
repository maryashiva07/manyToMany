const express = require("express");

const {enrollStudent, getStudentCourses} = require("../controllers/enrollController");

const router = express.Router();

//post request

router.post("/students/:studentId/courses/:courseId", enrollStudent);

//Get all

router.get("/students/:studentId/courses", getStudentCourses);


module.exports = router;