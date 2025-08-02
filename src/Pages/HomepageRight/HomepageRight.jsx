import React from "react";
import HomeRightCard from "../HomeRightCard/HomeRightCard";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const HomepageRight = () => {
  const {
    data: announcements = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["allAnnouncements"],
    queryFn: async () => {
      const res = await axios.get("https://byte-forum-server.vercel.app/announcement-data");
      return res.data; // 🟢 Correct way to extract data
    },
  });

  console.log(announcements);

  if (isLoading) {
    return (
      <div className="p-4 text-center text-gray-500">
        Loading Announcement...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-4 text-center text-red-500">
        Failed to load Announcement: {error.message}
      </div>
    );
  }

  return (
    <div className="sticky top-0 grid gap-y-5">
      {announcements.map((announcement) => (
        <HomeRightCard
          key={announcement._id}
          announcement={announcement}
        ></HomeRightCard>
      ))}
    </div>
  );
};

export default HomepageRight;
