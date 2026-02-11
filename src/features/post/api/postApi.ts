import type { Post } from "../types/post";

const fetchPosts = async (): Promise<Post[]> => {
  const res = await fetch("https://dummyjson.com/posts");
  const data = await res.json();
  return data.posts;
};

export { fetchPosts };
