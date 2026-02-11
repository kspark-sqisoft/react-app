import { Card, CardContent } from "@/components/ui/card";
import { usePosts } from "../hooks/usePosts";
import type { Post } from "../types/post";
import { motion } from "motion/react";

const PostPage = () => {
    const { data, isLoading, error } = usePosts();
    if (isLoading) return <p className="p-4">loading...</p>;
    if (error) return <p className="p-4">error: {error.message}</p>;

    return (
        <div className="grid gap-4">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
            >
                Posts
            </motion.div>
            {data?.map((post: Post) => (
                <Card key={post.id}>
                    <CardContent className="p-4">
                        <h3 className="font-bold text-lg mb-1">{post.title}</h3>
                        <p className="text-sm text-muted-foreground">{post.body}</p>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}

export default PostPage