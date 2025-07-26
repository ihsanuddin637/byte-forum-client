import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { useNavigate } from "react-router";
import axios from "axios";
import useAuth from "../../../../Hooks/useAuth";

const AddPost = () => {
  const navigate = useNavigate();
  //   const axiosSecure = useAxiosSecure();
  const [tags, setTags] = useState([]);
  useEffect(() => {
    // if (user?.email) {
    axios
      .get("http://localhost:3000/tag-data")
      .then((response) => {
        setTags(response.data || []);
        console.log(response);
      })
      .catch((error) => {
        console.error("Error fetching event data:", error);
        setTags([]);
      });
    // }
  }, [axios]);

  const { user } = useAuth();
  const handleCreateUsers = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const groupData = Object.fromEntries(formData.entries());

    // Add default vote values
    groupData.upVote = Number(0);
    groupData.downVote = Number(0);
    // groupData.name = user.displayName;
    // groupData.email = user.email;
    // groupData.photo = user.photoURL;

    console.log(groupData);
    axios.post("http://localhost:3000/post-data", groupData).then((data) => {
      console.log(data.data);
      if (data.data.insertedId) {
        Swal.fire({
          title: "Successfully Post Created!",
          icon: "success",
          draggable: true,
        });
        form.reset();
        navigate("/dashboard/my-post");
      }
    });
  };
  return (
    <div className="max-w-10/12 mx-auto my-16">
      <h2 className="text-[#129ee7] text-center pb-5 font-bold text-5xl">
        Create Post
      </h2>
      <form onSubmit={handleCreateUsers} className="max-w-2/3 mx-auto">
        <div className="grid grid-cols-1 gap-5">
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
          {/* <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
            <label className="label">Description</label>
            <input
              type="text"
              className="input w-full outline-2 outline-[#129ee7]"
              name="description"
              placeholder="Post Description"
              required
            />
          </fieldset> */}

          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
            <label className="label">Description</label>
            <textarea
              className="textarea h-36 w-full outline-2 outline-[#129ee7]"
              name="description"
              placeholder="Post Description"
              required
            ></textarea>
          </fieldset>

          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
            <label className="label">Tag</label>
            <select
              name="category"
              defaultValue="Pick a browser"
              className="select w-full outline-2 outline-[#129ee7]"
              required
            >
              <option disabled={false}>Pick a Tag</option>
              {tags.map((tag) => (
                <option key={tag._id} value={tag.tag}>
                  {tag.tag}
                </option>
              ))}
            </select>
          </fieldset>
          {/* <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
            <label className="label">Up Vote</label>
            <input
              type="number"
              max={0}
              min={0}
              className="input w-full outline-2 outline-[#129ee7]"
              name="upVote"
              placeholder="0"
              required
            />
          </fieldset>
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
            <label className="label">Down Vote</label>
            <input
              type="number"
              max={0}
              min={0}
              className="input w-full outline-2 outline-[#129ee7]"
              name="downVote"
              placeholder="0"
              required
            />
          </fieldset> */}
        </div>

        <button className="relative inline-block px-4 py-2 font-medium group w-full mt-5">
          <span className="absolute inset-0 w-full h-full transition duration-200 ease-out transform translate-x-1 translate-y-1 bg-[#129ee7] group-hover:-translate-x-0 group-hover:-translate-y-0"></span>
          <span className="absolute inset-0 w-full h-full bg-[#129ee7] border-2 border-[#129ee7] group-hover:bg-[#129ee7]"></span>
          <span className="relative text-white">Create Post</span>
        </button>
      </form>
    </div>
  );
};

export default AddPost;
