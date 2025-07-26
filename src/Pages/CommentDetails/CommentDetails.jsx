import React, { useEffect, useState } from "react";
import axios from "axios";
import CommentDetailsTable from "../CommentDetailsTable/CommentDetailsTable";
import { useParams } from "react-router";

const CommentDetails = () => {
  const { id } = useParams();
  const [comments, setComments] = useState([]);
  console.log(comments);
  useEffect(() => {
    // if (user?.email) {
    axios
      .get(`http://localhost:3000/post-comment-data/${id}`)
      .then((response) => {
        setComments(response.data || []);
        console.log(response);
      })
      .catch((error) => {
        console.error("Error fetching event data:", error);
        setComments([]);
      });
    // }
  }, [id, axios]);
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
