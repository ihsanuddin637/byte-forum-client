import React from "react";

const ClientProfilePost = ({ myPost }) => {
  const { title, description, category, time, upVote } = myPost;
  return (
    <div className="card bg-base-200 shadow-sm">
      <div className="card-body">
        <h2 className="card-title">{title}</h2>
        <p>{description}</p>
        <p>Total Vote: {upVote}</p>
        <p>Posted Time: {time}</p>
        <div className="card-actions justify-start">
          <button className="badge badge-secondary">{category}</button>
        </div>
      </div>
    </div>
  );
};

export default ClientProfilePost;
