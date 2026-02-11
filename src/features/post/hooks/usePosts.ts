import { useQuery } from "@tanstack/react-query";
import { fetchPosts } from "../api/postApi";

const usePosts = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["posts"],
    queryFn: fetchPosts,
  });
  return { data, isLoading, error };
};

export { usePosts };
