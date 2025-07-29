import React, { useEffect, useState } from "react";
import ManageUsersTable from "./../../../ManageUsersTable/ManageUsersTable";
import useAxiosSecure from "../../../../Hooks/useAxiosSecure";

const ManageUsers = () => {
  const [allUsers, setAllUsers] = useState([]);
  const axiosSecure = useAxiosSecure();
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
    <div>
      <div className="overflow-x-auto">
        <table className="table">
          {/* head */}
          <thead>
            <tr>
              <th></th>
              <th>User Name</th>
              <th>User Email</th>
              <th>Role</th>
              <th>Subscription Status</th>
              <th>Make Admin</th>
            </tr>
          </thead>
          <tbody>
            {allUsers.map((allUser) => (
              <ManageUsersTable
                key={allUser._id}
                allUser={allUser}
              ></ManageUsersTable>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageUsers;
