import React, { useEffect, useState } from "react";
import CommentDetailsTable from "../CommentDetailsTable/CommentDetailsTable";
import { useParams } from "react-router";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import axios from "axios";

const CommentDetails = () => {
  const { id } = useParams();
  const [comments, setComments] = useState([]);
  const axiosSecure = useAxiosSecure();
  const [pageCount, setPageCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const numberOfPages = Math.ceil(pageCount / itemsPerPage);
  const pages = [...Array(numberOfPages).keys()];

  useEffect(() => {
    axios
      .get(
        `https://byte-forum-server.vercel.app/comment-pagination/${id}?page=${currentPage}&limit=${itemsPerPage}`
      )
      .then((response) => {
        setComments(response.data || []);
      })
      .catch((error) => {
        console.error("Error fetching post data:", error);
        setComments([]);
      });
  }, [currentPage, itemsPerPage]);

  // 🔢 Get total post count
  useEffect(() => {
    axios
      .get(`https://byte-forum-server.vercel.app/post-comment-count/${id}`)
      .then((res) => {
        setPageCount(res.data.count || 0);
      })
      .catch((err) => {
        console.error("Error fetching count:", err);
        setPageCount(0);
      });
  }, [axios, id]);

  useEffect(() => {
    // if (user?.email) {
    axiosSecure
      .get(`post-comment-data/${id}`)
      .then((response) => {
        setComments(response.data || []);
        console.log(response);
      })
      .catch((error) => {
        console.error("Error fetching event data:", error);
        setComments([]);
      });
    // }
  }, [id, axiosSecure]);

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
    <div>
      <div className="overflow-x-auto">
        <table className="table">
          {/* head */}
          <thead>
            <tr>
              <th></th>
              <th>Commenter Name</th>
              <th>Commenter Email</th>
              <th>Comment</th>
              <th>Feedback</th>
              <th>Report</th>
            </tr>
          </thead>
          <tbody>
            {comments.map((singleComment) => (
              <CommentDetailsTable
                key={singleComment._id}
                singleComment={singleComment}
              ></CommentDetailsTable>
            ))}
          </tbody>
        </table>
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
    </div>
  );
};

export default CommentDetails;
