import { useQuery } from "@tanstack/react-query";
import { fetchTodos } from "../api/todoApi";

const useTodos = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["todos"],
    queryFn: fetchTodos,
  });
  return { data, isLoading, error };
};

export { useTodos };
