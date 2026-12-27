import { useEffect, useState } from "react";
import { getPosts, deletePost } from "../api";
import PostCard from "../components/PostCard";
import { Search } from "lucide-react";


export default function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  async function fetchPosts() {
    try {
      setLoading(true);
      const data = await getPosts();
      setPosts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchPosts();
  }, []);

  async function handleDelete(id) {
    try {
      await deletePost(id);
      setPosts((previousPosts) =>
        previousPosts.filter((post) => post.id !== id)
      );
    } catch (err) {
      setError(err.message);
    }
  }

  const filteredPosts = posts.filter((post) =>
    `${post.username} ${post.content}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );


  async function handleDelete(id) {
    const confirmDelete = window.confirm(
        "Are you sure you want to delete this post?"
    );

    if (!confirmDelete) return;

    try {
        await deletePost(id);

        setPosts((previousPosts) =>
            previousPosts.filter((post) => post.id !== id)
        );
    } catch (error) {
        console.error(error);
        alert("Unable to delete post");
    }
}


  return (
    <div>

      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900">
          Explore Posts
        </h1>

        <p className="text-gray-500 mt-2">
          Discover ideas and conversations from the community.
        </p>
      </div>

      <div className="relative mb-8">
        <Search className="absolute left-4 top-3 text-gray-400" />

        <input
          type="text"
          placeholder="Search posts..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-white border rounded-xl py-3 pl-12 pr-4 outline-none focus:ring-2 focus:ring-indigo-200"
        />
      </div>

      {error && (
        <p className="text-red-500 mb-4">{error}</p>
      )}

      {loading ? (
        <p className="text-gray-500">Loading posts...</p>
      ) : filteredPosts.length === 0 ? (
        <p className="text-gray-500">No posts found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredPosts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

    </div>
  );
}