import { Link } from "react-router-dom";
import { NOTES as COPY } from "@/data/pages/site";
import { POSTS } from "@/data/posts";
import { PROFILE } from "@/data/profile";
import { GoIcon, LeaveIcon } from "@/shared/elements/icons";
import PillLink from "@/shared/elements/PillLink";
import NoteGlyph from "./NoteGlyph";
import NoteMeta from "./NoteMeta";

/** One sheet per note, the newest on black. */
export default function NoteList() {
    return (
        <div className="sec pg">
            <h1 className="h1">{COPY.title}</h1>
            <p className="sub">{COPY.lead}</p>
            <ol className="nbs">
                {POSTS.map((post, i) => (
                    <li key={post.slug} className={i === 0 ? "nb top dark" : "nb"}>
                        <NoteGlyph post={post} onBlack={i === 0} />
                        <div>
                            <NoteMeta post={post} readTime />
                            <h2>
                                <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                            </h2>
                            <p className="n-x">{post.excerpt}</p>
                        </div>
                        <span className="nb-a" aria-hidden="true">
                            <GoIcon />
                        </span>
                    </li>
                ))}
            </ol>
            <section className="n-end">
                <h2 className="h2">{COPY.closing}</h2>
                <div className="acts">
                    <PillLink kind="b1" href={PROFILE.linkedin} label={COPY.follow} icon={<LeaveIcon />} />
                    <PillLink kind="b2" to="/contact" label={COPY.suggest} icon={<GoIcon />} />
                </div>
            </section>
        </div>
    );
}
