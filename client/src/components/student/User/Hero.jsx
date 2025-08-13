import React from "react";
import { assets } from "../../../assets/assets";

function Hero() {
  return (
    <div className="flex items-center justify-center flex-col w-full text-center md:pt-36 pt-20 px-7 md:px-0 space-y-4 bg-gradient-to-b from-cyan-100/70">
      <h1 className="md:text-5xl mx-auto max-w-3xl text-[#1F2937] md:leading-[60px] font-bold relative">
        Empower your future with the courses designed to{" "}
        <span className="text-blue-500">
          fit your choice.
          <img
            src={assets.sketch}
            alt="sketch"
            className="hidden md:block absolute -bottom-7 right-0"
          />
        </span>
      </h1>
      <p className="text-gray-500 mx-auto max-w-2xl">
        We bring together world-class instructors, interactive content, and a
        supportive community to help you achieve your personal and professional
        goals.
      </p>
    </div>
  );
}

export default Hero;
