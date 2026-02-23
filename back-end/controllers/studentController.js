const Student = require('../models/Student');

exports.studentAdd = async (req,res) => {
    try{
        
        const {fname,lname, rno, gender} = req.body;
        const alreadyExist = await Student.findOne({rno});
            if(alreadyExist) {
                return res.status(400).json({ message: "Student Already Exist"})
            }
           
        const createStudent  = new Student({
            fname,
            lname,
            rno,
            gender
        });
        
        await createStudent.save();
            res.status(201).json({ message: "Student Created Succesfully"});
        
    }catch (err) {
        console.log("Error", err)
        res.status(500).json({message: "Server Error"});
    }
}

exports.studentList = async (req,res) => {
    try{
        const studentList = await Student.find();
        res.status(200).json(studentList);
    } catch (err) {
        res.status(500).json({ err: err.message, message: "Error"})
    }
}

exports.studentDelete = async (req,res) => {
    try{
        const _id= req.params._id;
        
        await Student.findByIdAndDelete({_id});
        
        res.status(200).json({message: "Student deleted successfully!!"});
        alert("Student deleted successfully!!");
    } catch (err) {
        console.log("Real error", err)
        res.status(500).json({err: err.message, message: "Error"})
    }
}