import React, { useState } from "react";

const CommentDetailsTable = ({ singleComment }) => {
  const [isdisabled, setIsDisabled] = useState(true);
  const [submitReport, setSubmitReport] = useState([]);
  const { commenter_name, commenter_email, comment } = singleComment;
  const handdleComment = (e, singleComment) => {
    const ReportedComment = e.target.value;
    // console.log(data, singleComment);
    setSubmitReport({ ReportedComment, ...singleComment });
    setIsDisabled(false);
  };

  const handleReport = () => {
    fetch("https://byte-forum-server.vercel.app/reported-comment", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(submitReport),
    })
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        if (data.insertedId) {
          console.log("Successfully Comment Reported To Admin");
          setIsDisabled(true);
        }
      });
  };
  return (
    <tr className="hover:bg-base-300">
      <th></th>
      <td>{commenter_name}</td>
      <td>{commenter_email}</td>
      <td>{comment}</td>
      <td>
        <form className="fieldset">
          <select
            onChange={(e) => handdleComment(e, singleComment)}
            defaultValue="Pick One Feedback"
            className="select"
          >
            <option disabled={false}>Pick One Feedback</option>
            <option>Off-topic or irrelevant</option>
            <option>Abusive or disrespectful language</option>
            <option>Spam or promotional content</option>
          </select>
        </form>
      </td>
      <td>
        <button
          onClick={handleReport}
          disabled={isdisabled}
          className={`btn btn-primary ${
            isdisabled ? "cursor-not-allowed" : ""
          }`}
        >
          Report To Admin
        </button>
      </td>
    </tr>
  );
};

export default CommentDetailsTable;
