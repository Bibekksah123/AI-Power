import React, { useContext } from "react";
import { AppContext } from "../../../central-context/AppContext";

function EnrollCourse() {
  const { allCourses, calculatCourseDuration } = useContext(AppContext);

  const lectureProgressArray = [
    { id: 1, lecture: "3/10", completed: false },
    { id: 2, lecture: "7/10", completed: true },
    { id: 3, lecture: "5/10", completed: false },
    { id: 4, lecture: "10/10", completed: true },
    { id: 5, lecture: "6/10", completed: false },
    { id: 6, lecture: "9/10", completed: true },
    { id: 7, lecture: "4/10", completed: false },
  ];

  return (
    <div className="md:px-36 px-4 py-10 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        📚 My Enrollment
      </h1>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
          <thead className="bg-gray-100 text-gray-700 text-sm">
            <tr>
              <th className="px-4 py-3 text-left font-semibold">Course</th>
              <th className="px-4 py-3 text-left font-semibold">Duration</th>
              <th className="px-4 py-3 text-left font-semibold">Completed</th>
              <th className="px-4 py-3 text-left font-semibold">
                Lecture Status
              </th>
            </tr>
          </thead>
          <tbody>
            {allCourses.length > 0 &&
              allCourses.map((course, index) => {
                const progress = lectureProgressArray[index];
                const statusColor = progress?.completed
                  ? "bg-green-100 text-green-700"
                  : "bg-yellow-100 text-yellow-700";

                return (
                  <tr
                    key={course._id}
                    className="border-t hover:bg-gray-50 transition"
                  >
                    <td className="px-4 py-4 flex items-center space-x-4 min-w-[200px]">
                      <img
                        src={course.courseThumbnail}
                        alt="Course Thumbnail"
                        className="w-14 h-14 object-cover rounded-md"
                      />
                      <div>
                        <p className="font-medium text-gray-800">
                          {course.courseTitle}
                        </p>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-gray-700 whitespace-nowrap">
                      {calculatCourseDuration(course)}
                    </td>
                    <td className="px-4 py-4 text-blue-600 font-semibold whitespace-nowrap">
                      {progress?.lecture}
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <span
                        className={`px-3 py-1 text-sm rounded-full font-medium ${statusColor}`}
                      >
                        {progress?.completed ? "Completed" : "On Going"}
                      </span>
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default EnrollCourse;
