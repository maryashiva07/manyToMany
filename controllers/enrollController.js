const {Student, Course} = require("../modules/associations");

//Enroll studetns into courses

const enrollStudent = async (req, res) =>{
    try{
         const studentId = req.params.studentId;
         const courseId = req.params.courseId;

         const student = await Student.findByPk(studentId);

         if(!student){
            return res.status(404).json({
                 message: "Student not found!"
            });
         }

         const course = await Course.findByPk(courseId);

         if(!course){
            return res.status(404).json({
                message: "Courses not found"
            });
         }

         await student.addCourse(course);

         res.status(201).json({
            message:"Student Enrolled Successfully!"
         });
    }
    catch(err){
        res.status(500).json({
            message: "Error on Enrolling",
            err: err.message
        });
    }
};



//Get students

const getStudentCourses = async (req, res) => {

    try {

        const studentId = req.params.studentId;


        const student = await Student.findByPk(studentId, {
            include: Course
        });


        if (!student) {

            return res.status(404).json({
                message: "Student not found"
            });

        }

         res.json(student);

    } catch (error) {

        res.status(500).json({
            message: "Error fetching student courses",
            error: error.message
        });

    }
};


module.exports = {
    enrollStudent,
    getStudentCourses
};