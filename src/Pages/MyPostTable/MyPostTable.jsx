import axios from "axios";
import React from "react";
import { IoIosArrowDropright } from "react-icons/io";
import { Link } from "react-router";
import Swal from "sweetalert2";

const MyPostTable = ({ myPost, myPosts, setMyPosts }) => {
  const { _id, title, upVote } = myPost;
  const handleDelete = (_id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        axios.delete(`https://byte-forum-server.vercel.app/post-delete/${_id}`).then((data) => {
          console.log(data.data);
          if (data.data.deletedCount) {
            const remainingEvent = myPosts.filter((event) => event._id !== _id);
            setMyPosts(remainingEvent);
            Swal.fire({
              title: "Deleted!",
              text: "Your event has been deleted.",
              icon: "success",
            });
          }
        });
      }
    });
  };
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
      <td onClick={() => handleDelete(_id)} className="btn btn-primary">
        Delete
      </td>
    </tr>
  );
};

export default MyPostTable;
