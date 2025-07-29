import { Link } from "react-router";
import Comment from "../Comment/Comment";
import Share from "../Share/Share";
import { BiDownvote, BiUpvote } from "react-icons/bi";
import { FaRegComment } from "react-icons/fa";
import { PiShareFatThin } from "react-icons/pi";

const AllPost = ({ allPost }) => {
  // const { id } = useParams()
  // const [commentCount, setCommentCount] = useState([]);
  // console.log(commentCount)
    // useEffect(() => {
    //   // if (user?.email) {
    //   axios
    //     .get(`https://byte-forum-server.vercel.app/post-comment-data/${id}`)
    //     .then((response) => {
    //       setCommentCount(response.data || []);
    //       console.log(response);
    //     })
    //     .catch((error) => {
    //       console.error("Error fetching event data:", error);
    //       setCommentCount([]);
    //     });
    //   // }
    // }, [id, axios]);
  const { name, photo, time, title, _id, upVote, downVote } = allPost;
  return (
    <Link to={`/post-details/${_id}`}>
      <div className="card bg-white card-md shadow-sm">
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
          <p>{title}</p>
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
            <div>
              <FaRegComment />
              {/* {comments.map((comment) => (
                <p key={comment._id} comment={comment}>
                  {comment.length}
                </p>
              ))} */}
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
