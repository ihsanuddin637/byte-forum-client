import { Link } from "react-router";
import { BiDownvote, BiUpvote } from "react-icons/bi";
import { FaRegComment } from "react-icons/fa";
import { PiShareFatThin } from "react-icons/pi";

const AllPost = ({ allPost }) => {
  const { name, photo, time, title, _id, upVote, downVote, commentCount } =
    allPost;
  console.log(commentCount);

  return (
    <Link to={`/post-details/${_id}`}>
      <div className="card bg-base-200 card-md shadow-sm">
        <div className="card-body">
          <div className="flex gap-2 items-center">
            <img className="w-6 h-6 rounded-full" src={photo} alt="" />
            <div>
              <h2>{name}</h2>
              <p>
                <small>{time}</small>
              </p>
            </div>
          </div>
          <p className="text-lg">{title}</p>
          <div className="flex items-center justify-around text-xl">
            <div className="flex items-center gap-2">
              <p className="flex items-center gap-1">
                <BiUpvote />
                {upVote}
              </p>
              <p className="flex items-center gap-1">
                <BiDownvote />
                {downVote}
              </p>
            </div>
            <div className="flex items-center gap-1">
              <FaRegComment />
              <span>{commentCount || 0}</span>
            </div>
            <div>
              <PiShareFatThin />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default AllPost;
