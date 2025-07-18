import axios from "axios";
import React, { useEffect, useState } from "react";
import AllPost from "../../AllPost/AllPost";

const HomepageCenter = () => {
  const [allPosts, setAllPosts] = useState([]);
  useEffect(() => {
    // if (user?.email) {
    axios
      .get("http://localhost:3000/post-data/order")
      .then((response) => {
        setAllPosts(response.data || []);
        console.log(response);
      })
      .catch((error) => {
        console.error("Error fetching event data:", error);
        setAllPosts([]);
      });
    // }
  }, [axios]);
  return (
    <div className="grid gap-y-5">
      {allPosts.map((allPost) => (
        <AllPost key={allPost._id} allPost={allPost}></AllPost>
      ))}
    </div>
  );
};

export default HomepageCenter;
