import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function SearchBar() {
  const navigate = useNavigate()
  const [input, setInput] = useState('')
  const handleSearch = (e) => {
    e.preventDefault()
    if(input=='') return
    navigate("/course/"+input);
  }
  return (
      <form onSubmit={handleSearch} className="flex items-center max-w-xl bg-white rounded-2xl mx-auto w-full px-4 h-12 md:h-14 border border-gray-500/20">
        <input
        type="text"
        onChange={(e) => setInput(e.target.value)}
        value={input}
          placeholder="Search for Courses"
          className="w-full h-full outline-none text-gray-500/80"
        />
        <button type="submit" className="bg-blue-600 rounded md:px-10 px-7 text-white md:py-3 py-2 mx-1 cursor-pointer">Search</button>
      </form>
  );
}

export default SearchBar;
