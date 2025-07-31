import React, { useState } from "react";
import {
  Description,
  Dialog,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
const CommentDetailsTable = ({ singleComment }) => {
  const [isdisabled, setIsDisabled] = useState(true);
  const [submitReport, setSubmitReport] = useState([]);
  const [showAllText, setShowAllText] = useState(false);
  const { commenter_name, commenter_email, comment } = singleComment;
  const charLimit = 20;
  const isLongText = comment.length > charLimit;
  const displayedText = comment.slice(0, charLimit);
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
      <td>
        {displayedText}
        {isLongText && ".."}{" "}
        {isLongText && (
          <button
            onClick={() => setShowAllText(true)}
            className="text-blue-600 ml-2 underline text-sm"
          >
            See More
          </button>
        )}
        {/* Modal */}
        {showAllText && (
          <Dialog
            open={showAllText}
            onClose={() => setShowAllText(false)}
            className="relative z-50"
          >
            <div className="fixed inset-0 flex w-screen items-center justify-center p-4">
              <DialogPanel className="max-w-lg space-y-4 border bg-white p-12">
                <DialogTitle className="font-bold">
                  Full Comment
                </DialogTitle>
                <p>
                  {comment}
                </p>
                <div className="flex gap-4">
                  <button className="btn btn-primary" onClick={() => setShowAllText(false)}>Close</button>
                </div>
              </DialogPanel>
            </div>
          </Dialog>
        )}
      </td>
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
