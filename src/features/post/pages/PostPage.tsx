import { Card, CardContent } from "@/components/ui/card";
import { usePosts } from "../hooks/usePosts";
import type { Post } from "../types/post";

const PostPage = () => {
    const { data, isLoading, error } = usePosts();
    if (isLoading) return <p className="p-4">loading...</p>;
    if (error) return <p className="p-4">error: {error.message}</p>;

    return (
        <div className="grid gap-4">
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