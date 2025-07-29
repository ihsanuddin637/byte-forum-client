import React, { useEffect, useState } from "react";
import MyPostTable from "../../../MyPostTable/MyPostTable";
import useAuth from "../../../../Hooks/useAuth";
import useAxiosSecure from "../../../../Hooks/useAxiosSecure";

const MyPost = () => {
  const { user } = useAuth();
  const [myPosts, setMyPosts] = useState([]);
  const axiosSecure = useAxiosSecure();
  useEffect(() => {
    // if (user?.email) {
    axiosSecure
      .get(`user/${user.email}`)
      .then((response) => {
        setMyPosts(response.data || []);
        console.log(response);
      })
      .catch((error) => {
        console.error("Error fetching event data:", error);
        setMyPosts([]);
      });
    // }
  }, [user?.email, axiosSecure]);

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
              <MyPostTable
                myPosts={myPosts}
                setMyPosts={setMyPosts}
                key={myPost._id}
                myPost={myPost}
              ></MyPostTable>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyPost;
