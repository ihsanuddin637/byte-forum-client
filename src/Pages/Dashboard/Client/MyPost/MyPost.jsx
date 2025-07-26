import axios from "axios";
import React, { useEffect, useState } from "react";
import MyPostTable from "../../../MyPostTable/MyPostTable";
import useAuth from "../../../../Hooks/useAuth";

const MyPost = () => {
  const { user } = useAuth();
  const [myPosts, setMyPosts] = useState([]);
  useEffect(() => {
    // if (user?.email) {
    axios
      .get(`http://localhost:3000/user/${user.email}`)
      .then((response) => {
        setMyPosts(response.data || []);
        console.log(response);
      })
      .catch((error) => {
        console.error("Error fetching event data:", error);
        setMyPosts([]);
      });
    // }
  }, [user?.email, axios]);

  return (
    <div>
      <div className="overflow-x-auto">
        <table className="table">
          {/* head */}
          <thead>
            <tr>
              <th></th>
              <th>Post Title</th>
              <th>Number of Votes</th>
              <th>Comment Button</th>
              <th>Delete Button</th>
            </tr>
          </thead>
          <tbody>
            {myPosts.map((myPost) => (
              <MyPostTable myPosts={myPosts} setMyPosts={setMyPosts} key={myPost._id} myPost={myPost}></MyPostTable>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyPost;
