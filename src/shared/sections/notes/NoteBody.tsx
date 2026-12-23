import { useId } from "react";
import { NOTE_PROJECTS } from "@/data/caseStudies";
import { DIAGRAMS } from "@/data/diagrams";
import { NOTE as COPY } from "@/data/pages/site";
import { type Post, postBodyWithIds } from "@/data/posts";
import StepDiagram from "@/shared/diagram/StepDiagram";
import { copyText, useBriefly } from "@/shared/hooks/useBriefly";
import { FIGURES } from "@/shared/sections/dev/postFigures";
import RedisTraffic from "./RedisTraffic";

function Code({ html }: { html: string }) {
    const [label, say] = useBriefly(COPY.copy);
    return (
        <div className="p-code dark">
            <button
                type="button"
                className="p-copy"
                onClick={async (e) => {
                    const code = e.currentTarget.nextElementSibling?.textContent ?? "";
                    say((await copyText(code)) ? "Copied" : "Copy failed");
                }}
            >
                {label}
            </button>
            {/* Scrolls sideways, so it has to be reachable by keyboard. */}
            <pre tabIndex={0} dangerouslySetInnerHTML={{ __html: html }} />
        </div>
    );
}

function Figure({ id }: { id: string }) {
    const arrow = useId();
    const figure = FIGURES[id];
    if (!figure) return null;
    if (id === "redis-connections") return <RedisTraffic caption={figure.caption} />;
    return (
        <figure className="p-fig">
            <div className="p-sc" tabIndex={0}>
                <svg viewBox={`0 0 ${figure.w} ${figure.h}`} role="img" aria-label={figure.label}>
                    <defs>
                        <marker
                            id={arrow}
                            viewBox="0 0 10 10"
                            refX="9"
                            refY="5"
                            markerWidth="7"
                            markerHeight="7"
                            orient="auto-start-reverse"
                        >
                            <path d="M0 1 L9 5 L0 9 z" className="pf-arrow" />
                        </marker>
                    </defs>
                    {figure.render(arrow)}
                </svg>
            </div>
            <figcaption>{figure.caption}</figcaption>
        </figure>
    );
}

/** The diagram of the project a note carries, where the post marks it. */
function ProjectDiagram({ post }: { post: Post }) {
    const project = NOTE_PROJECTS[post.slug];
    const diagram = project && DIAGRAMS[project.slug];
    return diagram ? <StepDiagram diagram={diagram} className="n-dg" /> : null;
}

/** Splits a post into its prose, its figures and its code. A split on a pattern
 *  with two groups leaves both between the pieces of prose, one of them empty. */
const PARTS = /<figure data-figure="([\w-]+)"><\/figure>|<pre>([\s\S]*?)<\/pre>/;

export default function NoteBody({ post }: { post: Post }) {
    const parts = postBodyWithIds(post).split(PARTS);
    return parts.map((part, i) => {
        if (!part?.trim()) return null;
        if (i % 3 === 1) return part === "project" ? <ProjectDiagram key={i} post={post} /> : <Figure key={i} id={part} />;
        if (i % 3 === 2) return <Code key={i} html={part} />;
        return <div key={i} dangerouslySetInnerHTML={{ __html: part }} />;
    });
}
