
import { Link, NavLink } from "react-router-dom";
import { MessageCircle, Plus } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

        <Link to="/" className="flex items-center gap-2">
          <MessageCircle className="text-indigo-600" size={28} />
          <span className="text-2xl font-bold text-gray-900">
            PostSpace
          </span>
        </Link>

        <div className="flex items-center gap-6">
          <NavLink to="/" className="font-medium text-gray-600 hover:text-indigo-600">
            Home
          </NavLink>

          <Link
            to="/new"
            className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
          >
            <Plus size={18} />
            Create Post
          </Link>
        </div>

      </div>
    </nav>
  );
}
