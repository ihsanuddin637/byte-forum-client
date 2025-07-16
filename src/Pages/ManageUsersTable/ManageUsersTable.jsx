import React from "react";

const ManageUsersTable = ({allUser}) => {
    const {name, email, membership} = allUser
  return (
    <tr className="hover:bg-base-300">
      <th></th>
      <td>{name}</td>
      <td>{email}</td>
      <td>{membership}</td>
      <td><button className="btn btn-primary">Make Admin</button></td>
    </tr>
  );
};

export default ManageUsersTable;
