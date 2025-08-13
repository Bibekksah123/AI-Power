import React, { useContext, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import SearchBar from '../../../components/student/other/SearchBar'
import { AppContext } from '../../../central-context/AppContext'
import CourseCard from '../../../components/student/course/CourseCard'
import Footer from '../../../components/student/User/Footer'

function Course() {
  const navigate = useNavigate()
  const { input } = useParams()
  const { allCourses } = useContext(AppContext);
  const [filterCourse, setfilterCourse] = useState([])
  
  useEffect(() => {
    if (allCourses && allCourses.length > 0) {
      const getCourse = allCourses.slice();
      input
        ? setfilterCourse(
            getCourse.filter((course) => course.courseTitle.toLowerCase().includes(input.toLowerCase()))
          )
        : setfilterCourse(getCourse);
    }
  },[allCourses,input])
  
  return (
    <>
    <div className="relative md:px-20 px-8 pt-20 text-left">
      <div className="flex flex-col md:flex-row items-center justify-between  w-full gap-6">
        <div>
          <h1 className="text-4xl font-semibold text-gray-800">Course List</h1>
          <p className="text-gray-500">
            <span
              className="text-blue-500 cursor-pointer"
              onClick={() => navigate("/")}
            >
              Home
            </span>
            /Course List
          </p>
        </div>
        <SearchBar data={input} />
      </div>
        <div className="grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid my-10  px-4 md:px-0 md:my-16 gap-4">
          {filterCourse.map((course) => (
            <CourseCard course={course} key={course._id} />
          ))}
      </div>
    </div>
      <Footer/>
    </>
  );
}

export default Course