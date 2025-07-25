import React from "react";
import { IoDocumentTextOutline } from "react-icons/io5";

const TotalComment = ({totalComments}) => {

  return (
    <div className="h-16 p-5 rounded-xl bg-blue-100 flex justify-between items-center">
      <div>
        <p>Total Comment</p>
        <h4>{totalComments.length}</h4>
      </div>
      <div>
        <p>
          <IoDocumentTextOutline />
        </p>
      </div>
    </div>
  );
};

export default TotalComment;
