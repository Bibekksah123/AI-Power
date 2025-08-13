import React, { useContext } from 'react'
import { Link } from 'react-router-dom';
import { AppContext } from '../../../central-context/AppContext';
import CourseCard from './CourseCard';

function CourseSection() {
  const { allCourses } = useContext(AppContext);
  return (
    <div className='py-16 md:px-40 px-10'>
      <h2 className='text-3xl font-medium text-gray-800'>Learn from the best</h2>
      <p className='text-sm md:text-base mt-3 text-gray-400'>
        Discover our top-rated courses across various categories. From coding
        and design to business and wellness, our courses are crafted to deliver
        results.
      </p>
      <div className="grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid my-10  px-4 md:px-0 md:my-16 gap-4">
        {allCourses.slice(0, 3).map((course) => (
          <CourseCard course={course} key={course._id}/>
        ))}
      </div>
      <Link to={"/course"} className='text-gray-600 border border-gray-500/80 px-10 py-3 rounded'>Show All Courses</Link>
    </div>
  );
}

export default CourseSection