import React from "react";
import { Link } from "react-router";
import Comment from "../Comment/Comment";
import Share from "../Share/Share";
import { BiDownvote, BiUpvote } from "react-icons/bi";

const AllPost = ({ allPost }) => {
  const { name, photo, time, title, _id, upVote, downVote } = allPost;
  return (
    <Link to={`/post-details/${_id}`}>
      <div className="card bg-white card-md shadow-sm">
        <div className="card-body">
          <div className="flex gap-2 items-center">
            <img className="w-6 h-6 rounded-full" src={photo} alt="" />
            <div>
              <h2>{name}</h2>
              <p>
                <small>{time}</small>
              </p>
            </div>
          </div>
          <p>{title}</p>
          <div className="flex items-center justify-around text-xl">
            <div className="flex items-center gap-2">
              <p className="flex items-center gap-1">
                <BiUpvote />{upVote}
              </p>
              <p className="flex items-center gap-1">
                <BiDownvote />{downVote}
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
    </Link>
  );
};

export default AllPost;
