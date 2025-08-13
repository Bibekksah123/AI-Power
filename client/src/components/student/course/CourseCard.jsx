import React, { useContext } from "react";
import { assets } from "../../../assets/assets";
import { Link } from "react-router-dom";
import { AppContext } from "../../../central-context/AppContext";

function CourseCard({ course }) {
  const { TotalRating } = useContext(AppContext)
  
  const discountedPrice = (
    course?.coursePrice -
    (course?.discount * course?.coursePrice) / 100
  ).toFixed(2);

  return (
    <Link to={"/coursedetails/" + course._id}>
      <div className="border border-gray-500/30 rounded-lg overflow-hidden">
        <img
          src={course?.courseThumbnail}
          alt="Course Thumbnail"
          className="object-cover w-full"
        />
        <div className="p-4">
          <h3 className="text-lg text-start font-semibold text-gray-800 mb-1">
            {course?.courseTitle}
          </h3>
          <p className="text-start text-gray-500 mb-2">
            By Sam
          </p>

          <div className="flex items-center gap-2 mb-2">
            <p className="text-sm font-medium text-yellow-600"> Rating: { TotalRating(course)}</p>
            <div className="flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <img key={i} src={i<Math.floor(TotalRating(course))?assets.star:assets.star_blank} alt="Star" className="w-4 h-4" />
              ))}
            </div>
            <p className="text-sm text-gray-500">
              ({course?.courseRatings?.length})
            </p>
          </div>

          <p className="text-start font-bold text-indigo-600">
            Price: ${discountedPrice}
          </p>
        </div>
      </div>
    </Link>
  );
}

export default CourseCard;
