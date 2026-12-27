
import { Link } from "react-router-dom";
import { User, Eye, Pencil, Trash2 } from "lucide-react";

export default function PostCard({ post, onDelete }) {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-lg transition">

      <div className="flex items-center gap-3 mb-4">
        <div className="bg-indigo-100 p-3 rounded-full">
          <User className="text-indigo-600" />
        </div>

        <div>
          <h3 className="font-bold text-gray-800">
            {post.username}
          </h3>
          <p className="text-sm text-gray-400">
            Community member
          </p>
        </div>
      </div>

      <p className="text-gray-600 leading-7 mb-5 whitespace-pre-wrap">
        {post.content}
      </p>

      <div className="flex justify-between border-t pt-4">

        <Link
          to={`/posts/${post.id}`}
          className="flex items-center gap-2 text-indigo-600 font-medium"
        >
          <Eye size={17} />
          View
        </Link>

        <Link
          to={`/edit/${post.id}`}
          className="flex items-center gap-2 text-blue-600"
        >
          <Pencil size={17} />
          Edit
        </Link>

        <button
          onClick={() => onDelete(post.id)}
          className="flex items-center gap-2 text-red-500"
        >
          <Trash2 size={17} />
          Delete
        </button>

      </div>
    </div>
  );
}
