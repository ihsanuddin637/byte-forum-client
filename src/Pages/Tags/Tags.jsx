import React, { useEffect, useState } from "react";
import SingleTag from "../SingleTag/SingleTag";
import useAxiosSecure from "../../Hooks/useAxiosSecure";

const Tags = () => {
  const axiosSecure = useAxiosSecure();
  const [tags, setTags] = useState([]);
  useEffect(() => {
    axiosSecure
      .get("tag-data")
      .then((response) => {
        setTags(response?.data || []);
        console.log(response);
      })
      .catch((error) => {
        console.error("Error fetching tag data:", error);
        setTags([]);
      });
  }, [axiosSecure]);
  return (
    <div className="flex items-center justify-center my-5 gap-x-3">
      {tags.map((singleTag) => (
        <SingleTag key={singleTag._id} singleTag={singleTag}></SingleTag>
      ))}
    </div>
  );
};

export default Tags;
