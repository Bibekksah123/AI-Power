import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { AppContext } from "../../../central-context/AppContext";
import { assets } from "../../../assets/assets";
import humanizeDuration from "humanize-duration";
import Footer from "../../../components/student/User/Footer";
import YouTube from "react-youtube";


function CourseDetails() {
  const { id } = useParams();
  const {
    allCourses,
    TotalRating,
    calculatCourseDuration,
    calculateChapterTime,
    calculateNoOfLecture,
  } = useContext(AppContext);

  const [courseData, setCourseData] = useState(null);
  const [isOpenOrClose, setisOpenOrClose] = useState({})
  const [isAlreadyInrolled, setisAlreadyInrolled] = useState(false)
  const [playerData, setplayerData] = useState(null)

  const hadleLectureCloseOrOpen = (index) => {
    setisOpenOrClose((pre)=>({...pre,[index]:!pre[index]}))
  }
  useEffect(() => {
    if (allCourses.length > 0 && id) {
      const getData = allCourses.find((course) => course._id === id);
      setCourseData(getData);
    }
  }, [allCourses, id]);

  const item = (course) => {
    const discountedPrice = (
      course?.coursePrice -
      (course?.discount * course?.coursePrice) / 100
    ).toFixed(2);
    return discountedPrice
  }

  return (
    <>
      <div className="flex flex-col-reverse md:flex-row items-start justify-between w-full gap-10 md:px-36 px-8 pt-20 text-left bg-gray-50">
        <div className="max-w-xl z-10 text-gray-700">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800 leading-tight">
            {courseData?.courseTitle}
          </h1>

          <p
            dangerouslySetInnerHTML={{
              __html: courseData?.courseDescription.slice(0, 200),
            }}
            className="pt-2 md:text-lg text-base text-gray-600 leading-relaxed"
          ></p>

          <div className="flex items-center flex-wrap gap-3 mt-5 mb-3">
            <p className="text-sm font-medium text-yellow-600 bg-yellow-100 px-3 py-1 rounded-full">
              ⭐ Rating: {TotalRating(courseData)}
            </p>
            <div className="flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <img
                  key={i}
                  src={
                    i < Math.floor(TotalRating(courseData))
                      ? assets.star
                      : assets.star_blank
                  }
                  alt="Star"
                  className="w-4 h-4"
                />
              ))}
            </div>
            <p className="text-sm text-gray-500">
              ({courseData?.courseRatings?.length} reviews)
            </p>
            {courseData?.enrolledStudents?.length > 0 && (
              <p className="text-sm bg-blue-50 text-blue-700 px-3 py-1 rounded-full">
                🎓 {courseData?.enrolledStudents?.length} students
              </p>
            )}
          </div>

          <p className="text-sm mb-8">
            Course by{" "}
            <span className="text-base text-blue-700 underline cursor-pointer font-semibold">
              Sam
            </span>
          </p>

          <div className="mt-8">
            <h2 className="text-2xl font-bold text-gray-800 border-b pb-2 mb-4">
              📚 Course Structure
            </h2>
            <div className="space-y-3">
              {courseData?.courseContent.map((chapter, index) => (
                <div
                  key={index}
                  className="border border-gray-200 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
                >
                  <div
                    className="flex items-center justify-between px-4 py-3 gap-4 cursor-pointer select-none border-b"
                    onClick={() => hadleLectureCloseOrOpen(index)}
                  >
                    <div className="flex items-center gap-2">
                      <img
                        src={assets.down_arrow_icon}
                        alt="arrow"
                        className="w-4 h-4"
                      />
                      <p className="text-base font-medium text-gray-800">
                        {chapter?.chapterTitle}
                      </p>
                    </div>
                    <p className="text-sm text-gray-500">
                      {chapter?.chapterContent.length} lectures ·{" "}
                      {calculateChapterTime(chapter)}
                    </p>
                  </div>
                  <div className="overflow-hidden transition-all duration-300">
                    <ul className="px-4 py-2 divide-y">
                      {isOpenOrClose[index] &&
                        chapter.chapterContent.map((lecture) => (
                          <li
                            key={lecture?.lectureId}
                            className="flex items-center py-2 gap-3"
                          >
                            <img
                              src={assets.play_icon}
                              alt=""
                              className="h-4 w-4 mt-1"
                            />
                            <div className="flex items-center justify-between w-full text-sm text-gray-700">
                              <p>{lecture?.lectureTitle}</p>
                              <div className="flex gap-3 items-center">
                                {lecture.isPreviewFree && (
                                  <p
                                    className="cursor-pointer text-blue-500 font-medium"
                                    onClick={() =>
                                      setplayerData({
                                        videoId: lecture?.lectureUrl
                                          .split("/")
                                          .pop(),
                                      })
                                    }
                                  >
                                    preview
                                  </p>
                                )}
                                <p className="text-gray-500">
                                  {humanizeDuration(
                                    lecture.lectureDuration * 60 * 1000,
                                    { units: ["h", "m"] }
                                  )}
                                </p>
                              </div>
                            </div>
                          </li>
                        ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="m-8">
            <h1 className="text-xl text-gray-700 font-semibold">
              Course Description
            </h1>
            <p
              dangerouslySetInnerHTML={{
                __html: courseData?.courseDescription,
              }}
              className="pt-3 text-gray-500 text-[16px]"
            ></p>
          </div>
        </div>

        <div className="p-4 bg-white rounded-lg shadow-md max-w-md mx-auto">
          <div className="overflow-hidden rounded-md">
            {playerData ? (
              <YouTube videoId={ playerData.videoId} opts={{playerVars:{autoplay:1}}} iframeClassName="w-full aspect-video" />
            ) : (
              <img
                src={courseData?.courseThumbnail}
                alt="Course Thumbnail"
                className="w-full h-48 object-cover transition-transform duration-300 hover:scale-105"
              />
            )}
          </div>

          <div className="mt-4 flex items-center gap-2 text-sm text-gray-700">
            <img
              src={assets.time_left_clock_icon}
              alt="Clock Icon"
              className="w-5 h-5"
            />
            <p>
              <span className="text-red-600 font-semibold">
                5 days left at this price!
              </span>
            </p>
          </div>

          <div className="mt-3 text-lg font-bold flex gap-2 items-center text-gray-800">
            ${item(courseData)}
            <p className="text-sm text-green-600 font-medium">
              {courseData?.discount} % off
            </p>
          </div>

          <div className="flex items-center flex-wrap gap-3 mt-4 mb-2">
            <p className="text-sm font-medium text-yellow-700 bg-yellow-100 px-3 py-1 rounded-full">
              ⭐ Rating: {TotalRating(courseData)}
            </p>

            <div className="flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <img
                  key={i}
                  src={
                    i < Math.floor(TotalRating(courseData))
                      ? assets.star
                      : assets.star_blank
                  }
                  alt="Star"
                  className="w-4 h-4"
                />
              ))}
            </div>

            <div className="flex items-center gap-4">
              <h1 className=" text-gray-600 font-sans text-xl">
                Course Duration
              </h1>
              <p className="text-sm text-gray-600">
                {calculatCourseDuration(courseData)}
              </p>
              <p className="text-sm text-gray-600">
                {calculateNoOfLecture(courseData)} lessons
              </p>
            </div>
          </div>
          <button className="w-full font-medium rounded py-2 my-4 md:mt-6 bg-blue-500 text-white">
            {isAlreadyInrolled ? "Already Enroled" : "Enroll Now"}
          </button>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <p className="text-lg font-semibold text-gray-800 mb-4">
              What's in the course?
            </p>
            <ul className="list-disc list-inside text-gray-500">
              <li>Lifetime access with free updates.</li>
              <li>Step-by-step, hands-on project guidance.</li>
              <li>Downloadable resources and source code.</li>
              <li>Quizzes to test your knowledge.</li>
              <li>Certificate of completion.</li>
            </ul>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default CourseDetails;
