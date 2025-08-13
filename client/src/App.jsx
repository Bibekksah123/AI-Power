import React from "react";
import "./App.css";
import { Route, Routes, useMatch } from "react-router-dom";
import Home from "./pages/student/user/Home";
import Course from "./pages/student/course/Course";
import CourseDetails from "./pages/student/course/CourseDetails";
import EnrollCourse from "./pages/student/user/EnrollCourse";

import Navbar from "./components/student/User/Navbar";

function App() {
const isEducator=  useMatch("/educator/*")
  return (
    <div className="text-default min-h-screen bg-white">
      {!isEducator && <Navbar />}
      <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/course" element={<Course />} />
      <Route path="/coursedetails/:id" element={<CourseDetails />} />
      <Route path="/course/:input" element={<Course/>} />
      <Route path="/course/enrollment" element={<EnrollCourse />} />
      </Routes>
      </div>
  );
}

export default App;
