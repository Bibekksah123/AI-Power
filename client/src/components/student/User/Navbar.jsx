import React, { useContext } from "react";
import { assets } from "../../../assets/assets";
import { Link, useNavigate } from "react-router-dom";
import {
  useUser,
  useClerk,
  UserButton
} from "@clerk/clerk-react";
import { AppContext } from "../../../central-context/AppContext";


function Navbar() {
const {isEductor,setIsEducator}=useContext(AppContext)

  const isCoursePage = location.pathname.includes("/course");
  const navigate=useNavigate()

  const { openSignIn } = useClerk()
  const { user } = useUser()
  
  return (
    <div
      className={`flex items-center justify-between  px-4  sm:px-10 md:px-14 lg:px-36 py-4 border-b border-gray-200 ${
        isCoursePage ? "bg-white" : "bg-gradient-to-r from-pink-200 to-blue-400"
      }`}
    >
      <Link to={"/"}>
        <img
          src={assets.logo}
          alt="Logo"
          className="w-28 md:w-32 cursor-pointer"
        />
      </Link>
      <div className="hidden md:flex items-center gap-5 text-gray-600">
        {user && (
          <div className="flex items-center gap-5 ">
            <button
              onClick={() => navigate("/course")}
              className="cursor-pointer"
            >
              {isEductor ? "Edcator Dashboard" : "Become Developer"}
            </button>
            |<Link to={"/course/enrollment"}>My Enrollment</Link>
          </div>
        )}
        {user ? (
          <UserButton />
        ) : (
          <button
            onClick={() => openSignIn()}
            className=" bg-blue-600 cursor-pointer px-6 py-2 rounded-full text-white"
          >
            Create Account
          </button>
        )}
      </div>
      <div className="md:hidden flex items-center gap-2 sm:gap-5 text-gray-500">
        {user && (
          <div className="flex items-center gap-5">
            <button
              onClick={() => navigate("/course")}
              className="cursor-pointer"
            >
              {isEductor ? "Edcator Dashboard" : "Become Developer"}
            </button>
            <Link to={"/course/enrollment"}>My Enrollment</Link>
          </div>
        )}
        {user ? (
          <UserButton />
        ) : (
          <img
            onClick={() => openSignIn()}
            src={assets.user_icon}
            alt="user-icon"
          />
        )}
      </div>
    </div>
  );
}

export default Navbar;
