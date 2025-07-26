import React from "react";

const CommentDetailsTable = ({ singleComment }) => {
  const { commenter_name, commenter_email, comment } = singleComment;
  return (
    <tr className="hover:bg-base-300">
      <th></th>
      <td>{commenter_name}</td>
      <td>{commenter_email}</td>
      <td>{comment}</td>
      <td>
        <fieldset className="fieldset">
          <select defaultValue="Pick One Feedback" className="select">
            <option disabled={false}>Pick One Feedback</option>
            <option>Off-topic or irrelevant</option>
            <option>Abusive or disrespectful language</option>
            <option>Spam or promotional content</option>
          </select>
        </fieldset>
      </td>
      <td className="btn btn-primary">Report To Admin</td>
    </tr>
  );
};

export default CommentDetailsTable;
