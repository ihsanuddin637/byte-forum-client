import axios from "axios";
import React, { useEffect, useState } from "react";

const Notification = () => {
  const [announcements, setAnnouncements] = useState([]);
  useEffect(() => {
    // if (user?.email) {
    axios
      .get("https://byte-forum-server.vercel.app/announcement-data")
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
    <div>
      <ul
        tabIndex={0}
        className="dropdown-content menu bg-base-100 rounded-box z-1 w-72 p-2 shadow-sm"
      >
        {announcements.map((announcement) => (
          <li announcement={announcement}>
            <a>{announcement.title}</a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Notification;
