import React from "react";
import { assets, dummyTestimonial } from "../../../assets/assets";

function TestmonialSection() {
  return (
    <div>
      <div className="py-10 md:px-40 px-10">
        <h2 className="text-3xl font-medium text-gray-800">Testimonials</h2>
        <p className="text-sm md:text-base mt-3 text-gray-400">
          Hear from our learners as they share their journeys of transformation,
          success, and how our platform has made a difference in their lives.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2  md:grid-cols-3 gap-4 px-4 md:px-0 my-10 md:my-16">
          {dummyTestimonial.map((reaction) => (
            <div
              key={reaction?.name}
              className="bg-white rounded-md border md:h-54 border-blue-300 shadow-sm hover:shadow-md transition duration-300 max-w-xs mx-auto"
            >
              <div className="p-4">
                <div className="flex items-center gap-3 mb-3">
                  <img
                    src={reaction?.image}
                    alt={reaction?.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h3 className="text-sm font-semibold text-gray-800">
                      {reaction?.name}
                    </h3>
                    <p className="text-xs text-gray-500">{reaction.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 mb-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <img
                      key={i}
                      src={
                        i < Math.floor(reaction?.rating)
                          ? assets.star
                          : assets.star_blank
                      }
                      alt="Star"
                      className="w-3.5 h-3.5"
                    />
                  ))}
                </div>
                <p className="text-xs text-gray-600 text-start md:text-base">
                  {reaction?.feedback}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TestmonialSection;
