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
  const [upVote, setUpVote] = useState(0);
  const [downVote, setDownVote] = useState(0);
  useEffect(() => {
    // if (user?.email) {
    axios
      .get(`https://byte-forum-server.vercel.app/post-data/${id}`)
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

  const { _id, name, photo, title, category, time, description } = allPosts;

  const handleUpVote = () => {
    const increase = upVote + 1;
    setUpVote(increase);

    fetch(`https://byte-forum-server.vercel.app/post-data/upVote/${_id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ upVote: increase }), // only needed if using $set on backend
    })
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        if (data.modifiedCount > 0) {
          console.log("Successfully Upvoted!");
        }
      })
      .catch((error) => {
        console.error("Upvote failed:", error);
      });
  };
  const handleDownVote = () => {
    const decrease = downVote + 1;
    setDownVote(decrease);

    fetch(`https://byte-forum-server.vercel.app/post-data/downVote/${_id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ upVote: decrease }), // only needed if using $set on backend
    })
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        if (data.modifiedCount > 0) {
          console.log("Successfully DownVoted!");
        }
      })
      .catch((error) => {
        console.error("Upvote failed:", error);
      });
  };
  return (
    <div className="card bg-blue-50 card-md shadow-sm my-3 max-w-2/3 mx-auto">
      <div className="p-8">
        <div className="flex gap-2 items-center">
          <img className="w-8 h-8 rounded-full" src={photo} alt="" />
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
          <button className="rounded-full badge badge-primary">
            #{category}
          </button>
        </div>
        <div className="flex items-center justify-around text-xl">
          <div className="flex items-center gap-2">
            <p onClick={handleUpVote} className="cursor-pointer">
              <BiUpvote />
            </p>
            <p onClick={handleDownVote} className="cursor-pointer">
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
