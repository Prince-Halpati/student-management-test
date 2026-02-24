import { useState } from "react"
import axios from "axios";

export default function Addstudent() {
    const [errors, setErrors] = useState({});
    const [formData, setFormdata] = useState({
        fname: "",
        lname: "",
        rno: "",
        gender:""
    });

    const handleChange = (e) => {
        const {name, value} = e.target;

        const newData = {
            ...formData,
            [name]: value,
        };
        setFormdata(newData);
        setErrors(validateDetails(newData))
    }

    const validateRequired = (data) => {
        
        let validateError = {};
        if (!data.fname) validateError.fname = "First name is required";
        if (!data.lname) validateError.lname = "Last name is required";
        if(!data.rno) validateError.rno = "Roll number is required";
        if(!data.gender) validateError.gender = "Select Gender";

        return validateError;

    }

    const validateDetails = (data) => {
        
        let errors = {};

        if (data.fname && !/^[A-Za-z]+$/.test(data.fname)) errors.fname = "First name should be letters allowed";
        if (data.lname && !/^[A-Za-z]+$/.test(data.lname)) errors.lname = "Last name should be letters allowed"
        if (data.rno && isNaN(data.rno)) errors.rno = "Roll number must be a number"

        return errors;
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

         const validateDet = validateDetails(formData);
            const validateReq = validateRequired(formData);
            const finalError = { ...validateDet, ...validateReq};
            if(Object.keys(finalError).length > 0){
                setErrors(finalError);
                return ;
            }

        try{
            
            const response = await axios.post(
                "http://localhost:8000/api/student/insert", 
                formData
            );
            console.log("Student Created:",response.data)
            alert("Student Inserted Successfullt")
            window.location.href = "/Liststudent"
            setFormdata({
                fname:"",
                lname:"",
                rno:"",
                gender:""
            })
        } catch (err) {
            console.log(err);
            alert("This student roll number already exist! Please enter unique roll number");
            
        }
      
    }
    const handleReset = () => {
        setFormdata({
            fname:"",
            lname:"",
            rno:"",
            gender:""
        })
    }
    return(
        <>
        <div className="w-full  bg-gradient-to-b formt-pink-600 to-purple-600">
        <div className="py-2 bg-purple-300 shadow-xl text-white text-1xl text-end pr-4 flex justify-between">
            <p className="pl-5 bg-gradient-to-l form-yellow-900 to-red-600 text-green-100">Student @ Management</p>
            <a href="/Liststudent" className="bg-gradient-to-b form-yellow-900 to-blue-400 hover:bg-blue-100 px-4">Student List</a>
        </div>
        <div className="h-screen flex justify-center items-center">
            
            <div className="w-96 bg-white shadow-lg rounded-lg">
                <form action="" onSubmit={handleSubmit} className="py-3 bg-gradient-to-t form-green-700 to-blue-200">
                    <h2 className="text-gray-700 italic text-2xl text-center pb-3">Enter your details</h2>
                    <div className="text-center  pb-2">
                        <label htmlFor="" className="pr-50">First Name:</label><br />
                        <input type="text" name="fname" value={formData.fname} onChange={handleChange}  placeholder="enter your first name" className={`w-70 pl-2 border border-blue-300 focus:outline-blue-400  rounded ${errors.fname ? "border-red-500" : "border-blue-300"}`}/>
                        {errors.fname && <p className="text-red-500 text-sm">{errors.fname}</p> }
                    </div>
                    <div className="text-center pb-2">
                        <label htmlFor="" className="pr-50">Last Name:</label><br />
                        <input type="" name="lname" value={formData.lname} onChange={handleChange} placeholder="enter your last name" className={`w-70 pl-2 border border-blue-300 focus:outline-blue-400 rounded ${errors.lname ? "border-red-500" : "border-blue-300"}`}/>
                        {errors.lname && <p className="text-red-500 text-sm">{errors.lname}</p> }
                    </div>
                    <div className="text-center">
                        <label htmlFor="" className="pr-47">Roll Number:</label><br />
                        <input type="" name="rno" value={formData.rno} onChange={handleChange} placeholder="enter your roll mumber" className={`w-70 pl-2 border border-blue-300 focus:outline-blue-400 rounded ${errors.rno ? "border-red-500" : "border-blue-300"}`}/>
                        {errors.rno && <p className="text-red-500 text-sm ">{errors.rno}</p> }
                    </div>
                    <div className="text-center pt-3 ">
                        <input type="radio" name="gender" value="Male" checked={formData.gender === "Male"} onChange={handleChange} id="male" className="cursor-pointer  " /> <label htmlFor="male" className="pr-20 cursor-pointer">Male</label>
                        <input type="radio" name="gender" value="Female" checked={formData.gender === "Female"} onChange={handleChange} id="female" className="cursor-pointer"/> <label htmlFor="female" className="cursor-pointer">Female</label>
                        {errors.gender && <p className="text-red-500 text-sm ">{errors.gender}</p> }
                    </div>
                    <div className="flex justify-center items-center gap-9 pt-5 text-white">
                        <button type="submit" className="py-1 px-3 bg-blue-700 rounded cursor-pointer hover:bg-blue-600">Submit</button>
                        <button type="button" onClick={handleReset} className="py-1 px-3 bg-gray-500 rounded cursor-pointer hover:bg-gray-600">Reset</button>
                    </div>
                </form>
            </div>
        </div></div>

        </>
    )
}
