
const API = "/posts";

// GET all posts
export async function getPosts() {
  const response = await fetch(API);
  if (!response.ok) throw new Error("Unable to fetch posts");
  return response.json();
}

// GET one post
export async function getPost(id) {
  const response = await fetch(`${API}/${id}`);
  if (!response.ok) throw new Error("Post not found");
  return response.json();
}

// CREATE post
export async function createPost(post) {
  const response = await fetch(API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(post)
  });

  if (!response.ok) throw new Error("Unable to create post");
  return response.json();
}

// UPDATE post
export async function updatePost(id, post) {
  const response = await fetch(`${API}/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(post)
  });

  if (!response.ok) throw new Error("Unable to update post");
  return response.json();
}

// DELETE post
export async function deletePost(id) {
  const response = await fetch(`${API}/${id}`, {
    method: "DELETE"
  });

  if (!response.ok) throw new Error("Unable to delete post");
  return response.json();
}
