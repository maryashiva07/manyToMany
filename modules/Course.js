const{DataTypes} = require("sequelize");

const sequelize = require("../config/database");

const Course = sequelize.define("Course",{
    name:{
        type: DataTypes.STRING,
        allowNull:false
    },
    description:{
        type: DataTypes.TEXT,
        allowNull:false
    }
});

module.exports = Course;