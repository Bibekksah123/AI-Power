import React from 'react'
import { FaArrowRight } from "react-icons/fa";


function CallToAction() {
  return (
    <div className="-mt-5">
      <h2 className="text-3xl font-medium text-gray-800">
        Learn anything, anytime, anywhere
      </h2>
      <p className="text-sm md:text-base mt-3 text-gray-400 px-5">
        Incididunt sint fugiat pariatur cupidatat consectetur sit cillum anim id
        veniam aliqua proident excepteur commodo do ea.
      </p>
      <div className='flex items-center justify-center mt-5 gap-5'>
        <button className="bg-blue-600 rounded md:px-10 px-7 text-white md:py-3 py-2 mx-1 cursor-pointer">
          Get Started
        </button>
        <button className='flex items-center'>
          Learn More <FaArrowRight />
        </button>
      </div>
    </div>
  );
}

export default CallToAction