import { Link } from "react-router-dom";
import type { Post } from "@/data/posts";
import NoteGlyph from "./NoteGlyph";
import NoteMeta from "./NoteMeta";

/** A couple of notes in plain rows, under a case study or another note. */
export default function NoteRows({ title, posts }: { title: string; posts: Post[] }) {
    return (
        <section className="t-mo">
            <h2 className="h2">{title}</h2>
            <ol className="n-ls">
                {posts.map((post) => (
                    <li key={post.slug}>
                        <NoteGlyph post={post} />
                        <div>
                            <h3>
                                <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                            </h3>
                            <p>{post.excerpt}</p>
                        </div>
                        <NoteMeta post={post} />
                    </li>
                ))}
            </ol>
        </section>
    );
}
