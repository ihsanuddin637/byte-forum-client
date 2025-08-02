import React from "react";
import HomePageLeftCard from "../HomePageLeftCard/HomePageLeftCard";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";

const HomepageLeft = () => {
  const {
    data: allUsers = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["ranking"],
    queryFn: async () => {
      const res = await axios.get("https://byte-forum-server.vercel.app/user-data");
      return res.data; // 🟢 Correct way to extract data
    },
  });

  console.log(allUsers);

  if (isLoading) {
    return (
      <div className="p-4 text-center text-gray-500">
        Loading leaderboard...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-4 text-center text-red-500">
        Failed to load leaderboard: {error.message}
      </div>
    );
  }

  return (
    <div className="sticky top-0">
      <div className="card bg-base-200 shadow-md w-full mb-6">
        <div className="card-body p-4">
          <h2 className="card-title text-xl font-semibold text-black mb-3">
            🏆 Leaderboard - Top Contributors This Week
          </h2>
          {allUsers.length > 0 ? (
            allUsers.map((allUser, index) => (
              <HomePageLeftCard
                index={index}
                key={allUser._id}
                allUser={allUser}
              />
            ))
          ) : (
            <p className="text-sm text-gray-600">No contributors found.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default HomepageLeft;
