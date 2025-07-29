import axios from "axios";
import React from "react";
import Swal from "sweetalert2";

const ReportedCommentTable = ({
  reportedComment,
  reportedComments,
  setReportedComments,
}) => {
  const { _id, comment, ReportedComment, commenter_email } = reportedComment;

  const handleDelete = (commenter_email) => {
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
        // First delete user
        axios
          .delete(`https://byte-forum-server.vercel.app/user-delete/${commenter_email}`)
          .then(() => {
            // Then delete reported comment
            return axios.delete(
              `https://byte-forum-server.vercel.app/reported-comment-delete/${commenter_email}`
            );
          })
          .then((data) => {
            console.log(data.data);
            if (data.data.deletedCount) {
              const remainingEvent = reportedComments.filter(
                (comment) => comment.commenter_email !== commenter_email
              );
              setReportedComments(remainingEvent);
              Swal.fire({
                title: "Deleted!",
                text: "The user and comment have been removed.",
                icon: "success",
              });
            }
          })
          .catch((err) => {
            console.error("Error deleting user or comment:", err);
            Swal.fire({
              icon: "error",
              title: "Error!",
              text: "Failed to delete user or comment.",
            });
          });
      }
    });
  };

  return (
    <tr className="hover:bg-base-300">
      <th>{_id}</th>
      <td>{comment}</td>
      <td>{ReportedComment}</td>
      <td>{commenter_email}</td>
      <td
        onClick={() => handleDelete(commenter_email)}
        className="btn btn-primary cursor-pointer"
      >
        Ban User
      </td>
    </tr>
  );
};

export default ReportedCommentTable;
