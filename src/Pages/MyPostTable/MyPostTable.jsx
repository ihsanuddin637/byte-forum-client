import React from "react";
import { IoIosArrowDropright } from "react-icons/io";
import { Link } from "react-router";

const MyPostTable = ({ myPost }) => {
  const { _id, title, upVote } = myPost;
  return (
    <tr className="hover:bg-base-300">
      <th></th>
      <td>{title}</td>
      <td>{upVote}</td>
      <td className="cursor-pointer">
        <Link
          to={`/dashboard/my-post/comment-details/${_id}`}
          className="flex items-center gap-1"
        >
          Comment
          <IoIosArrowDropright />
        </Link>
      </td>
      <td className="btn btn-primary">Delete</td>
    </tr>
  );
};

export default MyPostTable;
