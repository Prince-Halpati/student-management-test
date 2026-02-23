const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema(
    {
        fname: {
            type: String,
            required: true
        },
        lname: {
            type: String,
            required: true
        },
        rno: {
            type: Number,
            required: true,
            unique: true
        },
        gender: {
            type: String,
            required: true,
            enum: ["Male", "Female","Other"]
        },      
    },
     { timestamps : true }
);
module.exports = mongoose.model("Student",studentSchema);