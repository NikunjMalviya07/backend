import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getPost , updatePost } from "../api";

function EditPost () {
    const { id } = useParams();
    const navigate = useNavigate();
    
    const [post, setPost] = useState(null);
    const [content, setContent] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchPost() {
            try {
                const data = await getPost(id);
                setPost(data);
                setContent(data.content);
            } catch (err) {
                setError(err.message);
            }
        }

        fetchPost();
    }, [id]);

    async function handleSubmit(e) {
        e.preventDefault();

        try {
            await updatePost(id, { content });
            navigate("/");
        } catch (err) {
            setError(err.message);
        }
    }

    if (error) {
        return <p className="text-red-500 text-center mt-10">{error}</p>;
    }

    if (!post) {
        return <p className="text-center mt-10">Loading...</p>;
    }

    return (
        <div className="max-w-xl mx-auto p-6">
            <h1 className="text-2xl font-bold mb-6">
                Edit Your Post
            </h1>

            <form onSubmit={handleSubmit} className="space-y-4">

                <p className="text-gray-600">
                    Editing post by @{post.username}
                </p>

                <textarea
                    className="w-full border p-3 rounded-lg"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    rows="5"
                    required
                />

                <button
                    type="submit"
                    className="bg-blue-600 text-white px-5 py-3 rounded-lg"
                >
                    Save Changes
                </button>

            </form>
        </div>
    );
}

export default EditPost;
