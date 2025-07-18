import React from "react";

const SingleTag = ({ singleTag }) => {
  const { tag } = singleTag;
  return (
    <div>
      <button className="border-1 px-5 py-2 rounded-full text-xs bg-white">#{tag}</button>
    </div>
  );
};

export default SingleTag;
