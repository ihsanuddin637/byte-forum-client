import React, { useEffect, useState } from "react";
import useAuth from "../../../../Hooks/UseAuth";
import axios from "axios";
import TotalPost from "./../../../TotalPost/TotalPost";
import TotalUser from "../../../TotalUser/TotalUser";
import TotalComment from "../../../TotalComment/TotalComment";
import AdminPieChart from "../../../AdminPieChart/AdminPieChart";
import TagManagement from "../../../TagManagement/TagManagement";

const AdminProfile = () => {
  const { user } = useAuth();
  const [adminsInfo, setAdminsInfo] = useState([]);
  useEffect(() => {
    // if (user?.email) {
    axios
      .get(`http://localhost:3000/users/${user?.email}`)
      .then((response) => {
        setAdminsInfo(response.data || []);
        console.log(response);
      })
      .catch((error) => {
        console.error("Error fetching event data:", error);
        setAdminsInfo([]);
      });
    // }
  }, [user?.email, axios]);
  const { name, email, image } = adminsInfo;
  console.log(image);
  return (
    <div className="w-10/12 mx-auto">
      <div className="flex items-center gap-5 border-2 border-blue-50 rounded-xl bg-blue-50 px-5 py-5">
        <div className="relative">
          <img className="rounded-full" src={image} alt="" />
          <span className="badge badge-secondary absolute top-18 -right-6">
            Admin
          </span>
        </div>
        <div>
          <h2>{name}</h2>
          <p>{email}</p>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-5 items-center my-5">
        <TotalPost></TotalPost>
        <TotalComment></TotalComment>
        <TotalUser></TotalUser>
      </div>
      <div className="grid grid-cols-2 items-center gap-5">
        <AdminPieChart></AdminPieChart>
        <TagManagement></TagManagement>
      </div>
    </div>
  );
};

export default AdminProfile;
