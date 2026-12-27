import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createPost } from "../api";

function CreatePost() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      await createPost({ username, content });

      // After successfully creating a post, go to Home
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Create a Post</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          className="w-full border p-3 rounded-lg"
          placeholder="Your username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <textarea
          className="w-full border p-3 rounded-lg"
          placeholder="What is on your mind?"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        />

        {error && <p className="text-red-500">{error}</p>}

        <button
          type="submit"
          className="bg-blue-600 text-white px-5 py-3 rounded-lg"
        >
          Publish Post
        </button>
      </form>
    </div>
  );
}

export default CreatePost;