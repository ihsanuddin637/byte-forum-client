import React, { useEffect, useState } from "react";
import HomeRightCard from "../HomeRightCard/HomeRightCard";
import useAxiosSecure from "../../Hooks/useAxiosSecure";

const HomepageRight = () => {
  const [announcements, setAnnouncements] = useState([]);
  const axiosSecure = useAxiosSecure();
  useEffect(() => {
    // if (user?.email) {
    axiosSecure
      .get("announcement-data")
      .then((response) => {
        setAnnouncements(response.data || []);
        console.log(response);
      })
      .catch((error) => {
        console.error("Error fetching event data:", error);
        setAnnouncements([]);
      });
    // }
  }, [axiosSecure]);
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
