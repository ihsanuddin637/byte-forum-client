import React from "react";

const ManageUsersTable = ({ allUser }) => {
  const { _id, name, email, membership, role } = allUser;

  const handleMakeAdmin = () => {
    const role = "Admin";
    fetch(`https://byte-forum-server.vercel.app/user/role/${email}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ role }), // send as { role: "Admin" }
    })
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        if (data.modifiedCount > 0) {
          console.log("User promoted to Admin successfully!");
        }
      })
      .catch((error) => {
        console.error("Failed to make admin:", error);
      });
  };

  return (
    <tr className="hover:bg-base-300">
      <th></th>
      <td>{name}</td>
      <td>{email}</td>
      <td>{role}</td>
      <td>{membership}</td>
      <td>
        <button onClick={handleMakeAdmin} className="btn btn-primary">
          Make Admin
        </button>
      </td>
    </tr>
  );
};

export default ManageUsersTable;
