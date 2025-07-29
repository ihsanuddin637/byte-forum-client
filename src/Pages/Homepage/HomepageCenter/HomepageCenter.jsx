import React, { useEffect, useState } from "react";
import AllPost from "../../AllPost/AllPost";
import axios from "axios";

const HomepageCenter = ({ tags, searchAttempted, search }) => {
  const [allPosts, setAllPosts] = useState([]);
  const [pageCount, setPageCount] = useState([]); // should be a number
  console.log(pageCount);
  const { count } = pageCount;
  console.log("The Total Data is:", count);
  // const [itemsPerPage, setItemsPerPage] = useState(5);
  // const itemsPerPage = 5;
  // const numberOfPages = Math.ceil(count / itemsPerPage);
  // const pages = [...Array(numberOfPages).keys()]; // call keys() with ()
  // console.log(pages);

  // Load default posts
  useEffect(() => {
    axios
      .get("http://localhost:3000/post-data/order")
      .then((response) => {
        setAllPosts(response.data || []);
      })
      .catch((error) => {
        console.error("Error fetching event data:", error);
        setAllPosts([]);
      });
  }, []);

  useEffect(() => {
    axios
      .get("http://localhost:3000/post-data-count")
      .then((response) => {
        setPageCount(response.data || []);
      })
      .catch((error) => {
        console.error("Error fetching event data:", error);
        setPageCount([]);
      });
  }, [axios]);

  // Update posts based on search result (tags)
  useEffect(() => {
    if (tags.length > 0) {
      setAllPosts(tags);
    } else if (searchAttempted) {
      setAllPosts([]); // show 'no result found'
    }
  }, [tags, searchAttempted]);

  // const handleItemsPerPage = (e) => {
  //   console.log(e.target.value);
  //   const val = parseInt(e.target.value);
  //   console.log(val);
  //   setItemsPerPage(val);
  // };

  return (
    <div className="grid gap-y-5">
      {searchAttempted && tags.length === 0 ? (
        <p className="text-center text-gray-500 mt-4">
          No results found for "<span className="font-semibold">{search}</span>"
        </p>
      ) : (
        allPosts.map((allPost) => (
          <AllPost key={allPost._id} allPost={allPost} />
        ))
      )}
      <div>
        {/* {pages.map((page) => (
          <button key={page} className="btn btn-primary bg-red-500">
            {page}
          </button>
        ))} */}
        {/* <select
          name=""
          id=""
          value={itemsPerPage}
          onChange={handleItemsPerPage}
        >
          <option value="10">10</option>
          <option value="20">20</option>
          <option value="50">50</option>
          <option value="100">100</option>
        </select> */}
      </div>
    </div>
  );
};

export default HomepageCenter;
