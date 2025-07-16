import axios from "axios";
import React, { useEffect, useState } from "react";
import { IoDocumentTextOutline } from "react-icons/io5";

const TotalPost = () => {
  const [totalPosts, setTotalPosts] = useState([]);
  useEffect(() => {
    // if (user?.email) {
    axios
      .get("http://localhost:3000/post-data")
      .then((response) => {
        setTotalPosts(response.data || []);
        console.log(response);
      })
      .catch((error) => {
        console.error("Error fetching event data:", error);
        setTotalPosts([]);
      });
    // }
  }, [axios]);
  return (
    <div className="h-16 p-5 rounded-xl bg-blue-100 flex justify-between items-center">
      <div>
        <p>Total Post</p>
        <h4>{totalPosts.length}</h4>
      </div>
      <div>
        <p>
          <IoDocumentTextOutline />
        </p>
      </div>
    </div>
  );
};

export default TotalPost;
