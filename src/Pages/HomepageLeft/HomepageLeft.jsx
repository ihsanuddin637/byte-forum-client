import React, { useEffect, useState } from "react";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import HomePageLeftCard from "../HomePageLeftCard/HomePageLeftCard";

const HomepageLeft = () => {
  const [allUsers, setAllUsers] = useState([]);
  const axiosSecure = useAxiosSecure();
  console.log(allUsers);
  useEffect(() => {
    // if (user?.email) {
    axiosSecure
      .get("user-data")
      .then((response) => {
        setAllUsers(response.data || []);
        console.log(response);
      })
      .catch((error) => {
        console.error("Error fetching event data:", error);
        setAllUsers([]);
      });
    // }
  }, [axiosSecure]);

  return (
    <div className="sticky top-0">
      <div className="card bg-white shadow-md w-full mb-6">
        <div className="card-body p-4">
          <h2 className="card-title text-xl font-semibold text-black mb-3">
            🏆 Leaderboard - Top Contributors This Week
          </h2>
          {allUsers.map((allUser) => (
            <HomePageLeftCard
              key={allUser._id}
              allUser={allUser}
            ></HomePageLeftCard>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomepageLeft;
