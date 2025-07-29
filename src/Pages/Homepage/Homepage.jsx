import React, { useState } from "react";
import HomepageCenter from "./HomepageCenter/HomepageCenter";
import HomepageLeft from "../HomepageLeft/HomepageLeft";
import HomepageRight from "../HomepageRight/HomepageRight";
import Banner from './../Banner/Banner';
import axios from "axios";

const Homepage = () => {
   const [tags, setTags] = useState([]);
  const [search, setSearch] = useState("");
  const [searchAttempted, setSearchAttempted] = useState(false);


const handleSearch = async (e) => {
  e.preventDefault();
  setSearchAttempted(true); // user tried searching

  try {
    const response = await axios.get(
      `https://byte-forum-server.vercel.app/search-by-tag?search=${search}`
    );
    setTags(response.data);
    console.log("Search results:", response.data);
  } catch (error) {
    console.error("Error fetching search results:", error);
    setTags([]);
  }
};
  return (
    <div>
      <Banner tags={tags} setTags={setTags} search={search} setSearch={setSearch} handleSearch={handleSearch}></Banner>
      <div className="grid grid-cols-12 gap-5">
        <div className="col-span-3 hidden lg:flex">
          <HomepageLeft></HomepageLeft>
        </div>
        <div className="col-span-12 lg:col-span-6">
          <HomepageCenter search={search} setSearch={setSearch} tags={tags} setTags={setTags} searchAttempted={searchAttempted}></HomepageCenter>
        </div>
        <div className="col-span-3 hidden lg:flex">
          <HomepageRight></HomepageRight>
        </div>
      </div>
    </div>
  );
};

export default Homepage;
