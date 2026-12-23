import { type Post, shortDate } from "@/data/posts";

export default function NoteMeta({ post, readTime = false, className = "n-m" }: { post: Post; readTime?: boolean; className?: string }) {
    return (
        <p className={className}>
            <time dateTime={post.date}>{shortDate(post.date)}</time>
            <span>{post.category}</span>
            {readTime ? <span>{post.readTime}</span> : null}
        </p>
    );
}
