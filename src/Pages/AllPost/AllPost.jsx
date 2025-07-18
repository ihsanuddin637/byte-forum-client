import React from "react";
import { Link } from "react-router";

const AllPost = ({ allPost }) => {
  const { name, photo, time, title, _id, category } = allPost;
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
          <div className="justify-end card-actions">
            <button className="btn btn-primary">{category}</button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default AllPost;
