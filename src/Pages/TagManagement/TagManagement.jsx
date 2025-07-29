import React from "react";
import Swal from "sweetalert2";
import useAxiosSecure from "../../Hooks/useAxiosSecure";

const TagManagement = () => {
  const axiosSecure = useAxiosSecure();
  const handleSubmit = (e) => {
    e.preventDefault();
    const tag = e.target.tag.value;
    const allTag = { tag: tag };
    axiosSecure.post("tag-data", allTag).then((data) => {
      console.log(data.data);
      if (data.data.insertedId) {
        Swal.fire({
          title: "Successfully Tag added",
          icon: "success",
          draggable: true,
        });
      }
    });
  };
  return (
    <div>
      <form
        onSubmit={handleSubmit}
        className="fieldset bg-blue-100 border-blue-100 rounded-box border p-4 h-72"
      >
        <legend className="fieldset-legend mt-10">Add Tag</legend>

        <label className="label">Add Tag</label>
        <input
          type="text"
          className="input w-full"
          name="tag"
          placeholder="Tag"
          required
        />

        <button className="btn btn-neutral mt-4">Add Tag</button>
      </form>
    </div>
  );
};

export default TagManagement;
