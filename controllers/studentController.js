const { Student } = require("../modules/associations");


// Create Student
const createStudent = async (req, res) => {
    try {

        const { name, email } = req.body;

        const student = await Student.create({
            name,
            email
        });

        res.status(201).json({
            message: "Student created successfully",
            student
        });

    } catch (error) {

        res.status(500).json({
            message: "Error creating student",
            error: error.message
        });

    }
};


// Get all Students
const getStudents = async (req, res) => {
    try {

        const students = await Student.findAll();

        res.json(students);

    } catch (error) {

        res.status(500).json({
            message: "Error fetching students",
            error: error.message
        });

    }
};


module.exports = {
    createStudent,
    getStudents
};