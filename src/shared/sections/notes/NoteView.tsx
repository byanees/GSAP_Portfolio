import { useMemo } from "react";
import { Link } from "react-router-dom";
import { CASE_STUDIES, NOTE_PROJECTS } from "@/data/caseStudies";
import { NOTE as COPY } from "@/data/pages/site";
import { type Post, POSTS, postSections } from "@/data/posts";
import { caseStudiesForPost } from "@/data/related";
import { BackIcon } from "@/shared/elements/icons";
import { useCurrentSection } from "@/shared/hooks/useCurrentSection";
import WorkingModel from "@/shared/models/WorkingModel";
import { Facts, Results } from "@/shared/sections/work/ProjectFacts";
import StudyLink from "@/shared/sections/work/StudyLink";
import NoteBody from "./NoteBody";
import NoteMeta from "./NoteMeta";
import NoteRows from "./NoteRows";

function Contents({ post }: { post: Post }) {
    const sections = useMemo(() => postSections(post), [post]);
    const ids = useMemo(() => sections.map((s) => s.id), [sections]);
    // The top third of the screen, under the menu bar.
    const current = useCurrentSection(ids, "-90px 0px -70% 0px");
    return (
        <nav className="jc" aria-label={COPY.contents}>
            <p>{COPY.contents}</p>
            <ol>
                {sections.map(({ id, title }) => (
                    <li key={id}>
                        <a href={`#${id}`} aria-current={id === current ? "true" : undefined}>
                            {title}
                        </a>
                    </li>
                ))}
            </ol>
        </nav>
    );
}

export default function NoteView({ post }: { post: Post }) {
    const project = NOTE_PROJECTS[post.slug];
    // A note that carries its own project has no case study to send people to.
    const related = project ? undefined : CASE_STUDIES.find((c) => caseStudiesForPost(post.slug).includes(c.slug));
    const at = POSTS.indexOf(post);
    const more = [1, 2].map((step) => POSTS[(at + step) % POSTS.length]);

    return (
        <div className="sec pg">
            <Link className="back" to="/blog">
                <BackIcon />
                {COPY.back}
            </Link>
            <h1 className="t-h1">{post.title}</h1>
            <NoteMeta post={post} readTime className="n-m t-m" />
            <div className="t-wm">
                <WorkingModel name={post.model} />
            </div>
            {project ? (
                <div className="n-fx">
                    <Results results={project.results} />
                    <Facts project={project} />
                </div>
            ) : null}
            <div className="p-lay">
                <Contents post={post} />
                <article className="p-body">
                    <p className="p-lead">{post.excerpt}</p>
                    <NoteBody post={post} />
                    <ul className="p-tags" aria-label={COPY.tags}>
                        {post.tags.map((tag) => (
                            <li key={tag}>{tag}</li>
                        ))}
                    </ul>
                </article>
            </div>
            {related ? <StudyLink study={related} label={COPY.caseStudy} /> : null}
            <NoteRows title={COPY.more} posts={more} />
        </div>
    );
}
