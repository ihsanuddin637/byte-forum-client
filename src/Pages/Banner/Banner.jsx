import React, { useState } from "react";
import Tags from "../Tags/Tags";
import axios from "axios";

const Banner = () => {
  const [tags, setTags] = useState([]);
  const [search, setSearch] = useState("");

  const handleSearch = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.get(
        `http://localhost:3000/search-by-tag?search=${search}`
      );
      setTags(response.data || []);
      console.log("Search results:", response.data);
    } catch (error) {
      console.error("Error fetching search results:", error);
      setTags([]);
    }
  };

  return (
    <div className="py-4">
      <form onSubmit={handleSearch} className="flex justify-center gap-2">
        <input
          name="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-base-200 outline-2 outline-red-300 rounded-lg shadow-md p-2 w-[500px]"
          type="text"
          placeholder="Search by tag..."
        />
        <button type="submit" className="relative inline-block text-lg group">
          <span className="relative z-10 block px-5 py-2 overflow-hidden font-medium leading-tight text-gray-800 transition-colors duration-300 ease-out border-2 border-gray-900 rounded-lg group-hover:text-white">
            <span className="absolute inset-0 w-full h-full px-5 py-3 rounded-lg bg-gray-50"></span>
            <span className="absolute left-0 w-48 h-48 -ml-2 transition-all duration-300 origin-top-right -rotate-90 -translate-x-full translate-y-12 bg-gray-900 group-hover:-rotate-180 ease"></span>
            <span className="relative">Search</span>
          </span>
          <span
            className="absolute bottom-0 right-0 w-full h-12 -mb-1 -mr-1 transition-all duration-200 ease-linear bg-gray-900 rounded-lg group-hover:mb-0 group-hover:mr-0"
            data-rounded="rounded-lg"
          ></span>
        </button>
      </form>

      {/* Show results */}
      <Tags tags={tags} />
    </div>
  );
};

export default Banner;