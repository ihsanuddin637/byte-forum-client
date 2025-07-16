import axios from "axios";
import React, { useEffect, useState } from "react";
import { IoDocumentTextOutline } from "react-icons/io5";

const TotalUser = () => {
  const [totalUsers, setTotalUsers] = useState([]);
  useEffect(() => {
    // if (user?.email) {
    axios
      .get("http://localhost:3000/user-data")
      .then((response) => {
        setTotalUsers(response.data || []);
        console.log(response);
      })
      .catch((error) => {
        console.error("Error fetching event data:", error);
        setTotalUsers([]);
      });
    // }
  }, [axios]);
  return (
    <div className="h-16 p-5 rounded-xl bg-blue-100 flex justify-between items-center">
      <div>
        <p>Total Post</p>
        <h4>{totalUsers.length}</h4>
      </div>
      <div>
        <p>
          <IoDocumentTextOutline />
        </p>
      </div>
    </div>
  );
};

export default TotalUser;
