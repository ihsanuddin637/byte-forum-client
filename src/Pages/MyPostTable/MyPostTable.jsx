import React from "react";

const MyPostTable = ({ myPost }) => {
  const { title, upVote } = myPost;
  return (
    <tr className="hover:bg-base-300">
      <th></th>
      <td>{title}</td>
      <td>{upVote}</td>
      <td>Comment</td>
      <td>Delete</td>
    </tr>
  );
};

export default MyPostTable;
