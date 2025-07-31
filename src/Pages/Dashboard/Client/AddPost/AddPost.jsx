import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { Link, useNavigate } from "react-router";
import useAuth from "../../../../Hooks/useAuth";
import useAxiosSecure from "../../../../Hooks/useAxiosSecure";
import axios from "axios";

const AddPost = () => {
  const navigate = useNavigate();
  const [tags, setTags] = useState([]);
  const [postCount, setPostCount] = useState([]);
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const [userData, setUserData] = useState([]);

  useEffect(() => {
    if (user?.email) {
      axiosSecure
        .get(`users/${user?.email}`)
        .then((response) => setUserData(response.data || {}))
        .catch((error) => {
          console.error("Error fetching user data:", error);
          setUserData({});
        });
    }
  }, [user?.email, axiosSecure]);

  const { membership } = userData || {};

  useEffect(() => {
    axios
      .get("https://byte-forum-server.vercel.app/tag-data")
      .then((response) => setTags(response.data || []))
      .catch((error) => {
        console.error("Error fetching tag data:", error);
        setTags([]);
      });
  }, []);

  useEffect(() => {
    if (user?.email) {
      axiosSecure
        .get(`user/${user.email}`)
        .then((response) => setPostCount(response.data || []))
        .catch((error) => {
          console.error("Error fetching post count:", error);
          setPostCount([]);
        });
    }
  }, [user?.email, axiosSecure]);

  const handleCreateUsers = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const groupData = Object.fromEntries(formData.entries());

    groupData.upVote = 0;
    groupData.downVote = 0;

    axiosSecure.post("post-data", groupData).then((data) => {
      if (data.data.insertedId) {
        Swal.fire({
          title: "Successfully Post Created!",
          icon: "success",
        });
        form.reset();
        navigate("/dashboard/my-post");
      }
    });
  };

  const postLimitReached =
    (membership === "Bronze" && postCount.length >= 5) ||
    (membership === "Gold" && postCount.length >= 10);

  return (
    <div className="max-w-10/12 mx-auto my-16">
      {!postLimitReached ? (
        <form onSubmit={handleCreateUsers} className="max-w-2/3 mx-auto">
          <div className="grid grid-cols-1 gap-5">
            {/* Author Image */}
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
              <label className="label">Author Image</label>
              <input
                type="url"
                className="input w-full outline-2 outline-[#129ee7]"
                name="photo"
                placeholder="Image Url"
                defaultValue={user.photoURL}
                readOnly
                required
              />
            </fieldset>

            {/* Author Name */}
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
              <label className="label">Author Name</label>
              <input
                type="text"
                className="input w-full outline-2 outline-[#129ee7]"
                name="name"
                placeholder="Name"
                defaultValue={user.displayName}
                readOnly
                required
              />
            </fieldset>

            {/* Author Email */}
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
              <label className="label">Author Email</label>
              <input
                type="email"
                className="input w-full outline-2 outline-[#129ee7]"
                name="email"
                placeholder="Email"
                defaultValue={user.email}
                readOnly
                required
              />
            </fieldset>

            {/* Title */}
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
              <label className="label">Title</label>
              <input
                type="text"
                className="input w-full outline-2 outline-[#129ee7]"
                name="title"
                placeholder="Post Title"
                required
              />
            </fieldset>

            {/* Description */}
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
              <label className="label">Description</label>
              <textarea
                className="textarea h-36 w-full outline-2 outline-[#129ee7]"
                name="description"
                placeholder="Post Description"
                required
              ></textarea>
            </fieldset>

            {/* Tag */}
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
              <label className="label">Tag</label>
              <select
                name="category"
                defaultValue="Pick a Tag"
                className="select w-full outline-2 outline-[#129ee7]"
                required
              >
                <option disabled>Pick a Tag</option>
                {tags.map((tag) => (
                  <option key={tag._id} value={tag.tag}>
                    {tag.tag}
                  </option>
                ))}
              </select>
            </fieldset>
          </div>

          <button className="relative inline-block px-4 py-2 font-medium group w-full mt-5">
            <span className="absolute inset-0 w-full h-full transition duration-200 ease-out transform translate-x-1 translate-y-1 bg-[#129ee7] group-hover:-translate-x-0 group-hover:-translate-y-0"></span>
            <span className="absolute inset-0 w-full h-full bg-[#129ee7] border-2 border-[#129ee7] group-hover:bg-[#129ee7]"></span>
            <span className="relative text-white">Create Post</span>
          </button>
        </form>
      ) : (
        <div className="max-w-xl mx-auto bg-white shadow-md rounded-lg p-8 text-center">
          <h2 className="text-red-500 text-2xl font-semibold mb-4">
            You have reached your post limit.
          </h2>
          <p className="text-gray-600 mb-6">
            Please upgrade your membership to continue posting.
          </p>
          <Link
            to="/membership"
            className="inline-block px-6 py-2 text-white bg-blue-600 hover:bg-blue-700 rounded-md transition"
          >
            Upgrade Membership
          </Link>
        </div>
      )}
    </div>
  );
};

export default AddPost;
