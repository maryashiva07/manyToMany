// Define Many-to-Many association

const Student = require("../modules/Student");
const Course = require("../modules/Course");

//students

Student.belongsToMany(Course,{
     through:"StudentCourses",
     foreignKey:"studentId"
});

//courses

Course.belongsToMany(Student,{
     through: "StudentCourses",
     foreignKey: "courseId"
});

module.exports = {
    Student,
    Course
}