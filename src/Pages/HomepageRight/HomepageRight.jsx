import axios from "axios";
import React, { useEffect, useState } from "react";
import HomeRightCard from "../HomeRightCard/HomeRightCard";

const HomepageRight = () => {
  const [announcements, setAnnouncements] = useState([]);
  useEffect(() => {
    // if (user?.email) {
    axios
      .get("http://localhost:3000/announcement-data")
      .then((response) => {
        setAnnouncements(response.data || []);
        console.log(response);
      })
      .catch((error) => {
        console.error("Error fetching event data:", error);
        setAnnouncements([]);
      });
    // }
  }, [axios]);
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
