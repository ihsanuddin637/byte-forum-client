import React from "react";

const HomeRightCard = ({ announcement }) => {
  const { title, description } = announcement;
  return (
    <div className="card bg-base-200 shadow-sm">
      <div className="card-body">
        <h2 className="card-title">{title}</h2>
        <p>{description}</p>
      </div>
    </div>
  );
};

export default HomeRightCard;
