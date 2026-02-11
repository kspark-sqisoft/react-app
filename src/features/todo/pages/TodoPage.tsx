import { Card, CardContent } from "@/components/ui/card";
import { useTodos } from "../hooks/useTodos";
import type { Todo } from "../types/todo";
import { motion } from "motion/react";

const TodoPage = () => {
    const { data, isLoading, error } = useTodos();
    if (isLoading) return <p className="p-4">loading...</p>;
    if (error) return <p className="p-4">error: {error.message}</p>;

    return (
        <div className="grid gap-3">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
            >
                Todos
            </motion.div>
            {data?.map((todo: Todo) => (
                <Card key={todo.id}>
                    <CardContent className="p-4 flex items-center gap-3">
                        <span className="text-xl">
                            {todo.completed ? "✅" : "⬜"}
                        </span>
                        <span>{todo.todo}</span>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}

export default TodoPage