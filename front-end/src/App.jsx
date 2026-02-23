import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css'
import Addstudent from "./pages/addstudent";
import Liststudent from "./pages/liststudent";

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Addstudent />} />
        <Route path="/Liststudent" element={<Liststudent />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
