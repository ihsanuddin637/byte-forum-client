import React from "react";

const HomePageLeftCard = ({ allUser }) => {
  return (
    <div>
      <ul className="space-y-3">
        {allUser?.length > 0 ? (
          allUser.map((user, idx) => (
            <li
              key={user._id}
              className="flex justify-between items-center bg-blue-50 px-4 py-2 rounded-md"
            >
              <div className="flex items-center gap-3">
                <span className="text-xl font-bold text-blue-500">
                  #{idx + 1}
                </span>
                <div>
                  <p className="font-semibold">{user.name}</p>
                  <p className="text-sm text-gray-500">
                    {user.posts} posts | {user.points} pts
                  </p>
                </div>
              </div>
              <span className="text-sm bg-blue-200 text-blue-800 px-2 py-1 rounded">
                🔥 Active
              </span>
            </li>
          ))
        ) : (
          <p className="text-sm text-gray-500">No contributors this week.</p>
        )}
      </ul>
    </div>
  );
};

export default HomePageLeftCard;
