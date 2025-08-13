import { createContext, useEffect, useState } from "react";
import { dummyCourses } from "../assets/assets";
import humanizeDuration from "humanize-duration";

export const AppContext = createContext();

export const ContextProvider = ({ children }) => {
  const [allCourses, setallCourses] = useState([]);
  const [isEducator, setIsEducator] = useState(true);

  const getAllCourse = () => {
    setallCourses(dummyCourses);
  };

  const calculateChapterTime = (chapter) => {
    let time = 0;
    chapter.chapterContent.map((lecture) => (time += lecture.lectureDuration));
    return humanizeDuration(time * 60 * 1000, { units: ["h", "m"] });
  };

  const calculatCourseDuration = (course) => {
    let time = 0;
    course?.courseContent.map((cour) =>
      cour?.chapterContent.map((du) => (time += du.lectureDuration))
    );
    return humanizeDuration(time * 60 * 1000, { units: ["h", "m"] });
  };

  const calculateNoOfLecture = (lecture) => {
    let lectureNumber = 0;
    lecture?.courseContent.forEach((lec) => {
      if (Array.isArray(lecture?.courseContent)) {
        lectureNumber += lecture?.courseContent.length;
      }
    });
    return lectureNumber;
  };

  const TotalRating = (course) => {
    if (course?.courseRatings?.length == 0) {
      return 0;
    }
    let averageRating = 0;
    course?.courseRatings?.forEach((rating) => {
      averageRating += rating?.rating;
    });
    return averageRating / course?.courseRatings?.length;
  };

  useEffect(() => {
    getAllCourse();
  }, []);

  const value = {
    allCourses,
    TotalRating,
    isEducator,
    setIsEducator,
    calculatCourseDuration,
    calculateChapterTime,
    calculateNoOfLecture,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
