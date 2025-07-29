import axios from "axios";
import React, { useEffect, useState } from "react";
import SingleTag from "../SingleTag/SingleTag";

const Tags = () => {
  const [tags, setTags] = useState([]);
  useEffect(() => {
    // if (user?.email) {
    axios
      .get("https://byte-forum-server.vercel.app/tag-data")
      .then((response) => {
        setTags(response.data || []);
        console.log(response);
      })
      .catch((error) => {
        console.error("Error fetching event data:", error);
        setTags([]);
      });
    // }
  }, [axios]);
  return (
    <div className="flex flex-wrap items-center justify-center my-5 gap-x-3">
      {tags.map((singleTag) => (
        <SingleTag key={singleTag._id} singleTag={singleTag}></SingleTag>
      ))}
    </div>
  );
};

export default Tags;
