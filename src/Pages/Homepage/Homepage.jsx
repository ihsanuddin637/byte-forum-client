import React, { useState } from "react";
import HomepageCenter from "./HomepageCenter/HomepageCenter";
import HomepageLeft from "../HomepageLeft/HomepageLeft";
import HomepageRight from "../HomepageRight/HomepageRight";
import Banner from "./../Banner/Banner";
import axios from "axios";

const Homepage = () => {
  const [tags, setTags] = useState([]);
  const [search, setSearch] = useState("");
  const [searchAttempted, setSearchAttempted] = useState(false);
  const [sortType, setSortType] = useState(""); // 🟡 Added
  const [sortOption, setSortOption] = useState("");
  const [posts, setPosts] = useState([]);
  const [clear, setClear] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    setSearchAttempted(true);

    try {
      const response = await axios.get(
        `https://byte-forum-server.vercel.app/search-by-tag?search=${search}`
      );
      setTags(response.data);
    } catch (error) {
      console.error("Error fetching search results:", error);
      setTags([]);
      setClear(true);
    }
  };
  console.log(tags);

  const handleSortChange = (e) => {
    setSortType(e.target.value);
    // setCurrentPage(0); // ✅ Reset to first page when sort type changes
  };

  return (
    <div>
      <Banner
        tags={tags}
        setTags={setTags}
        search={search}
        setSearch={setSearch}
        handleSearch={handleSearch}
        sortOption={sortOption}
        setSortOption={setSortOption}
        posts={posts}
        setPosts={setPosts}
        sortType={sortType}
        handleSortChange={handleSortChange}
        clear={clear}
        setClear={setClear}
      />
      <div className="grid grid-cols-12 gap-5">
        <div className="col-span-3 hidden lg:flex sticky top-0">
          <HomepageLeft />
        </div>
        <div className="col-span-12 lg:col-span-6">
          <HomepageCenter
            search={search}
            setSearch={setSearch}
            tags={tags}
            setTags={setTags}
            searchAttempted={searchAttempted}
            posts={posts}
            sortType={sortType}
          />
        </div>
        <div className="col-span-3 hidden lg:flex sticky top-0">
          <HomepageRight />
        </div>
      </div>
    </div>
  );
};

export default Homepage;
