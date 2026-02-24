import { useEffect, useState } from "react"
import axios from "axios";

export default function Liststudent() {
    const [students, setStudents] = useState([]);

    useEffect(() => {
        const fetchStudent = async () => {
        try{
            const studentList = await axios.get("http://localhost:8000/api/student/display");
            setStudents(studentList.data)       
        } catch (err) {
            console.log("Error data not fetched",err)
        }   
        }

       
        fetchStudent();
    },[])
    const studentDelete = async (id) => {
            try{
                
                 await axios.delete(`http://localhost:8000/api/student/delete/${id}`);
                setStudents(students.filter((p) => p._id !== id));
                alert("Student deleted successfully!!");
            } catch (err) {
                console.log("Error", err)
            }
    }
    return (
        <>
        <div className="w-full min-h-screen bg-gradient-to-b form-pink-600 to-purple-600">
            <div className="py-2 bg-gradient-to-b form-pink-600 to-purple-400 flex justify-evenly items-center">
                <h1 className="text-center text-white text-2xl ">Students Records List</h1>
                <a href="/" className="text-white bg-gradient-to-b form-green-800 to-blue-400 hover:bg-blue-300 px-4">Add Record</a>
            </div>
            <div className="mt-5 mx-auto text-center w-150 bg-gray-100 border border-blue-300 rounded-xl">
                <p className=""><b>Students</b><br/>Total: {students.length}</p>
            <hr className="mb-2"/>
            <div className="pt-5 max-h-120 w-150 bg-gray-100  rounded-xl p-3 flex flex-col justify-center gap-4 overflow-y-scroll">
                
                {students.length === 0 ? (
                    <p className="text-center text-gray-600">No Data Found</p>
                )  : (
                    students.map((students) => (
                        <div key={students._id} className="w-full bg-white border rounded-xl shadow-md p-1 flex items-center gap-6 hover:shadow-xl transition">
                            <img src="" alt="img" className="w-16 h-16 rounded-xl border" />
                            <div className="flex flex-col">
                                <h1 className="text-lg font-bold">{students.fname} {students.lname}</h1>
                                <h3 className="text-gray-600"><b>Roll No:</b> {students.rno} <b>Gender:</b> {students.gender}</h3>
                                <h3 className="text-gray-600"><b>Created:</b> {new Date(students.createdAt).toLocaleString()}</h3>
                                <button className="bg-red-500 rounded-xl hover:bg-red-600 text-white" onClick={() => studentDelete(students._id)}>Delete</button>
                            </div>
                        </div>
                    ))
                )}
            </div>
            </div>
        </div>
 
        </>
    )
}