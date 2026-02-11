import type { Todo } from "../types/todo";

const fetchTodos = async (): Promise<Todo[]> => {
  const res = await fetch("https://dummyjson.com/todos");
  const data = await res.json();
  return data.todos;
};

export { fetchTodos };
