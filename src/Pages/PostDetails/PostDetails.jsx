import axios from "axios";
import React, { useEffect, useState } from "react";
import { BiUpvote } from "react-icons/bi";
import { BiDownvote } from "react-icons/bi";
import { FaRegComment } from "react-icons/fa";
import { PiShareFatThin } from "react-icons/pi";
import { useParams } from "react-router";
import Comment from "../Comment/Comment";
import Share from "../Share/Share";

const PostDetails = () => {
  const { id } = useParams();
  const [allPosts, setAllPosts] = useState([]);
  useEffect(() => {
    // if (user?.email) {
    axios
      .get(`http://localhost:3000/post-data/${id}`)
      .then((response) => {
        setAllPosts(response.data || []);
        console.log(response);
      })
      .catch((error) => {
        console.error("Error fetching event data:", error);
        setAllPosts([]);
      });
    // }
  }, [id, axios]);
  const { name, photo, title, category, time, description } = allPosts;
  return (
    <div className="card bg-blue-50 card-md shadow-sm my-3 max-w-2/3 mx-auto">
      <div className="p-8">
        <div className="flex gap-2 items-center">
          <img className="w-6 h-6 rounded-full" src={photo} alt="" />
          <div>
            <h2>{name}</h2>
            <p>
              <small>{time}</small>
            </p>
          </div>
        </div>
        <h4>{title}</h4>
        <p>{description}</p>
        <div className="justify-start card-actions">
          <button className="rounded-full">#{category}</button>
        </div>
        <div className="flex items-center justify-around text-xl">
          <div className="flex items-center gap-2">
            <p>
              <BiUpvote />
            </p>
            <p>
              <BiDownvote />
            </p>
          </div>
          <div>
            <Comment></Comment>
          </div>
          <div>
            <Share></Share>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostDetails;
