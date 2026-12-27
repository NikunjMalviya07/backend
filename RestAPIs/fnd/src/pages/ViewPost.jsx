import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getPost } from "../api";

function ViewPost() {
  const { id } = useParams();

  const [post, setPost] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchPost() {
      try {
        const data = await getPost(id);
        setPost(data);
      } catch (err) {
        setError(err.message);
      }
    }

    fetchPost();
  }, [id]);

  if (error) {
    return <p className="text-center text-red-500 mt-10">{error}</p>;
  }

  if (!post) {
    return <p className="text-center mt-10">Loading post...</p>;
  }

  return (
    <div className="max-w-xl mx-auto p-6">
      <div className="bg-white rounded-xl shadow p-6">
        <p className="text-gray-500">@{post.username}</p>

        <h1 className="text-2xl font-bold mt-4">
          {post.content}
        </h1>

        <Link to="/" className="inline-block mt-6 text-blue-600">
          Back to Home
        </Link>
      </div>
    </div>
  );
}

export default ViewPost;