import React from "react";

const HomePageLeftCard = ({ allUser, index }) => {
  const { _id, name, posts, points } = allUser;

  return (
    <li
      key={_id}
      className="flex justify-between items-center bg-base-200 px-4 py-2 rounded-md mb-2"
    >
      <div className="flex items-center gap-3">
        <span className="text-xl font-bold text-blue-500">
          #{index + 1}
        </span>
        <div>
          <p className="font-semibold">{name}</p>
          <p className="text-sm text-gray-500 font-medium">
            {posts} posts | {points} pts
          </p>
        </div>
      </div>
      <span className="text-sm bg-blue-200 text-blue-800 px-2 py-1 rounded">
        🔥 Active
      </span>
    </li>
  );
};

export default HomePageLeftCard;