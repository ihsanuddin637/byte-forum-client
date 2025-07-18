import React from "react";
import { FaRegComment } from "react-icons/fa";
import useAuth from "./../../Hooks/useAuth";
import axios from "axios";
import Swal from "sweetalert2";

const Comment = () => {
  const { user } = useAuth();

  const handleComment = (e) => {
    e.preventDefault();
    const form = e.target;
    const comment = form.comment.value;

    const allComment = {
      comment,
      email: user.email,
      name: user.displayName,
      photo: user.photoURL,
      createdAt: new Date().toISOString(),
    };

    axios
      .post("http://localhost:3000/comment-data", allComment)
      .then((data) => {
        if (data.data.insertedId) {
          Swal.fire({
            title: "Thanks! Your comment is live",
            icon: "success",
            timer: 2000,
            showConfirmButton: false,
          });

          form.reset();
          document.getElementById("my_modal_3").close();
        }
      })
      .catch((err) => {
        console.error("Comment failed:", err);
        Swal.fire({
          title: "Failed to post comment",
          text: err.message,
          icon: "error",
        });
      });
  };

  return (
    <div>
      <FaRegComment
        onClick={() => document.getElementById("my_modal_3").showModal()}
        className="cursor-pointer"
        title="Add Comment"
      />

      <dialog id="my_modal_3" className="modal">
        <div className="modal-box">
          <form method="dialog">
            <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">
              ✕
            </button>
          </form>

          <form onSubmit={handleComment}>
            <div className="w-full p-5">
              <div className="flex items-center gap-3 mb-4">
                <img
                  className="w-8 h-8 rounded-full"
                  src={user.photoURL}
                  alt="User"
                />
                <span className="text-sm font-medium text-gray-700">
                  Comment as {user.displayName}
                </span>
              </div>
              <input
                name="comment"
                type="text"
                className="input input-bordered w-full mb-4"
                placeholder="Write your comment here..."
                required
              />
              <button type="submit" className="btn btn-neutral w-full">
                Submit Comment
              </button>
            </div>
          </form>
        </div>
      </dialog>
    </div>
  );
};

export default Comment;
