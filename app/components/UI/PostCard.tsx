'use client'

import { Post } from "@/data/Post";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

const PostCard = () => {
  const [posts, setPosts] = useState<Post[]>([]);

  async function fetchPosts() {
    try {
      const response = await fetch("http://127.0.0.1:8080/api/posts");

      if (!response.ok) {
        toast.error("Failed to fetch posts");
      }

      const data: Post[] = await response.json();
      setPosts(data);
    } catch (error) {
      toast.error("An error occurred while fetching posts");
    }
  }

  fetchPosts();

  return (
    <>
      <div className="grid bg-white grid-cols-1 md:grid-cols-2 lg:col-end-3 gap-5 ">
        {posts.map((post) => (
          <div className={""} key={post.id}>
            <h2 className="text-lg font-bold text-purple-400 mb-3">
              {post.title}
            </h2>

            <p className="text-zinc-400 mb-4">{post.body}</p>

            <small className="text-zinc-600">User ID: {post.userId}</small>
          </div>
        ))}
      </div>
    </>
  );
};

export default PostCard;
