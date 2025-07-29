import React, { useEffect, useState } from "react";
import ReportedCommentTable from "../../../ReportedCommentTable/ReportedCommentTable";
import useAxiosSecure from "../../../../Hooks/useAxiosSecure";

const ReportedComment = () => {
  const [reportedComments, setReportedComments] = useState([]);
  const axiosSecure = useAxiosSecure();
  console.log(reportedComments);
  useEffect(() => {
    // if (user?.email) {
    axiosSecure
      .get("reported-comment")
      .then((response) => {
        setReportedComments(response.data || []);
        console.log(response);
      })
      .catch((error) => {
        console.error("Error fetching event data:", error);
        setReportedComments([]);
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
              <th>Comment Id</th>
              <th>Reported Comment</th>
              <th>Feedback</th>
              <th>Commenter Email</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {reportedComments.map((reportedComment) => (
              <ReportedCommentTable
                key={reportedComment._id}
                reportedComments={reportedComments}
                setReportedComments={setReportedComments}
                reportedComment={reportedComment}
              ></ReportedCommentTable>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ReportedComment;
