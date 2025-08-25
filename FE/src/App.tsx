import { BrowserRouter, Routes, Route } from "react-router-dom";
import  Register from "./pages/Register";
import Login from "./pages/Login";
import Tasks from "./pages/Tasks";
import LandingPage from "./pages/LandingPage";

function App() {


  return (
    <>
     <BrowserRouter>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="/" element={<LandingPage />} />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
