const express = require("express");

const sequelize = require("./config/database");


//  associations
require("./modules/associations");


// Routes
const studentRoutes = require("./routes/studentRoutes");
const courseRoutes = require("./routes/courseRoutes");
const enrollmentRoutes = require("./routes/enrollRoutes");



const app = express();

app.use(express.json());

app.use("/api", studentRoutes);
app.use("/api", courseRoutes);
app.use("/api", enrollmentRoutes);


const PORT = process.env.PORT || 5000;


async function startServer() {

    try {

        await sequelize.authenticate();

        console.log("Database connected successfully!");

        await sequelize.sync();

        console.log("Tables created successfully!");


        app.listen(PORT, () => {

            console.log(
                `Server running on PORT:${PORT}`
            );

        });

    } catch (error) {

        console.log(
            "Database connection error:",
            error.message
        );

    }

}

startServer();