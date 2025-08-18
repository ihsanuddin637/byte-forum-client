import React, { useEffect, useState } from "react";
import AllPost from "../../AllPost/AllPost";
import axios from "axios";

const HomepageCenter = ({ tags, searchAttempted, search, sortType }) => {
  const [allPosts, setAllPosts] = useState([]);
  const [pageCount, setPageCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  const numberOfPages = Math.ceil(pageCount / itemsPerPage);
  const pages = [...Array(numberOfPages).keys()];

  const [commentCounts, setCommentCounts] = useState({});
  console.log(commentCounts);

  useEffect(() => {
    const fetchCommentCounts = async () => {
      try {
        const postIds = allPosts.map((post) => post._id);
        const res = await axios.post(
          "https://byte-forum-server.vercel.app/individual-comment-counts",
          { postIds }
        );

        const counts = {};
        res.data.forEach((item) => {
          counts[item.postId] = item.commentCount;
        });
        const post = [...allPosts];
        for (let id in counts) {
          const singlePostCount = post.find((p) => p._id === id);
          singlePostCount.commentCount = counts[id];
        }
        setCommentCounts(counts);
        setAllPosts(post);
      } catch (error) {
        console.error("Error fetching comment counts:", error);
      }
    };

    if (allPosts.length) {
      fetchCommentCounts();
    }
  }, []);

  // 🔁 Load paginated posts
  useEffect(() => {
    if (tags.length > 0 || searchAttempted) return;
    console.log("sorting useEffect");
    const fetchData = async () => {
      try {
        let url = "";

        if (sortType === "popularity") {
          url = "https://byte-forum-server.vercel.app/post-data/popularity"; // 🟡 Added
        } else {
          url = `https://byte-forum-server.vercel.app/pagination?page=${currentPage}&limit=${itemsPerPage}`;
        }

        const response = await axios.get(url);
        setAllPosts(response.data || []);
      } catch (error) {
        console.error("Error fetching post data:", error);
        setAllPosts([]);
      }
    };

    fetchData();
  }, [currentPage, itemsPerPage, tags, searchAttempted, sortType]); // 🟡 Added `sortType`

  // 🔢 Get total post count
  useEffect(() => {
    axios
      .get("https://byte-forum-server.vercel.app/post-data-count")
      .then((res) => {
        setPageCount(res.data.count || 0);
      })
      .catch((err) => {
        console.error("Error fetching count:", err);
        setPageCount(0);
      });
  }, []);

  // 🔍 If search happens
  useEffect(() => {
    if (tags.length > 0) {
      setAllPosts(tags);
    } else if (searchAttempted) {
      setAllPosts([]);
    }
  }, [tags, searchAttempted]);

  const handleItemsPerPage = (e) => {
    const val = parseInt(e.target.value);
    setItemsPerPage(val);
    setCurrentPage(0);
  };

  const handlePrev = () => {
    if (currentPage > 0) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < numberOfPages - 1) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  return (
    <div className="grid gap-y-5">
      {/* 🔍 Search result message */}
      {searchAttempted && tags.length === 0 ? (
        <p className="text-center text-gray-500 mt-4">
          No results found for "<span className="font-semibold">{search}</span>"
        </p>
      ) : (
        allPosts.map((allPost) => (
          <AllPost
            key={allPost._id}
            commentCounts={commentCounts}
            allPost={allPost}
          />
        ))
      )}

      {/* Pagination & Filter Controls */}
      <div className="text-center space-x-1 mt-4">
        <button
          onClick={handlePrev}
          disabled={currentPage === 0}
          className="btn btn-sm btn-outline"
        >
          Prev
        </button>
        {pages.map((page) => (
          <button
            key={page}
            onClick={() => setCurrentPage(page)}
            className={`btn btn-sm ${
              page === currentPage ? "btn-primary" : "btn-outline"
            }`}
          >
            {page + 1}
          </button>
        ))}
        <button
          onClick={handleNext}
          disabled={currentPage === numberOfPages - 1}
          className="btn btn-sm btn-outline"
        >
          Next
        </button>

        <select
          className="ml-4 border px-2 py-1 rounded"
          value={itemsPerPage}
          onChange={handleItemsPerPage}
        >
          <option value="5">5</option>
          <option value="10">10</option>
          <option value="20">20</option>
        </select>
      </div>
    </div>
  );
};

export default HomepageCenter;
