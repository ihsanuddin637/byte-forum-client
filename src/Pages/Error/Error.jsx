import React from "react";
import { Link } from "react-router";

const Error = () => {
  return (
    <div className="flex flex-col mt-48 justify-center items-center">
      <h1 className="text-5xl">No Page Found</h1>
      <Link to="/" className="btn btn-primary mt-4">
        Back To Home
      </Link>
    </div>
  );
};

export default Error;
