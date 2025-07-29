import React, { useEffect, useState } from "react";
import CommentDetailsTable from "../CommentDetailsTable/CommentDetailsTable";
import { useParams } from "react-router";
import useAxiosSecure from "../../Hooks/useAxiosSecure";

const CommentDetails = () => {
  const { id } = useParams();
  const [comments, setComments] = useState([]);
  const axiosSecure = useAxiosSecure();
  console.log(comments);
  useEffect(() => {
    // if (user?.email) {
    axiosSecure
      .get(`post-comment-data/${id}`)
      .then((response) => {
        setComments(response.data || []);
        console.log(response);
      })
      .catch((error) => {
        console.error("Error fetching event data:", error);
        setComments([]);
      });
    // }
  }, [id, axiosSecure]);
  return (
    <div>
      <div className="overflow-x-auto">
        <table className="table">
          {/* head */}
          <thead>
            <tr>
              <th></th>
              <th>Commenter Name</th>
              <th>Commenter Email</th>
              <th>Comment</th>
              <th>Feedback</th>
              <th>Report</th>
            </tr>
          </thead>
          <tbody>
            {comments.map((singleComment) => (
              <CommentDetailsTable
                key={singleComment._id}
                singleComment={singleComment}
              ></CommentDetailsTable>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CommentDetails;
