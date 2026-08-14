const { Course } = require("../modules/associations");


// Create Course
const createCourse = async (req, res) => {
    try {

        const { name, description } = req.body;

        const course = await Course.create({
            name,
            description
        });

        res.status(201).json({
            message: "Course created successfully",
            course
        });

    } catch (error) {

        res.status(500).json({
            message: "Error creating course",
            error: error.message
        });

    }
};


// Get all Courses
const getCourses = async (req, res) => {
    try {

        const courses = await Course.findAll();

        res.json(courses);

    } catch (error) {

        res.status(500).json({
            message: "Error fetching courses",
            error: error.message
        });

    }
};


module.exports = {
    createCourse,
    getCourses
};