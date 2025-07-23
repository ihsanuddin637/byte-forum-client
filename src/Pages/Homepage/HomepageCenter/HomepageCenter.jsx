import axios from "axios";
import React, { useEffect, useState } from "react";
import AllPost from "../../AllPost/AllPost";

const HomepageCenter = ({ tags, searchAttempted, search }) => {
  const [allPosts, setAllPosts] = useState([]);

  // Load default posts
  useEffect(() => {
    axios
      .get("http://localhost:3000/post-data/order")
      .then((response) => {
        setAllPosts(response.data || []);
      })
      .catch((error) => {
        console.error("Error fetching event data:", error);
        setAllPosts([]);
      });
  }, []);

  // Update posts based on search result (tags)
  useEffect(() => {
    if (tags.length > 0) {
      setAllPosts(tags);
    } else if (searchAttempted) {
      setAllPosts([]); // show 'no result found'
    }
  }, [tags, searchAttempted]);

  return (
    <div className="grid gap-y-5">
      {searchAttempted && tags.length === 0 ? (
        <p className="text-center text-gray-500 mt-4">
          No results found for "<span className="font-semibold">{search}</span>"
        </p>
      ) : (
        allPosts.map((allPost) => (
          <AllPost key={allPost._id} allPost={allPost} />
        ))
      )}
    </div>
  );
};

export default HomepageCenter;