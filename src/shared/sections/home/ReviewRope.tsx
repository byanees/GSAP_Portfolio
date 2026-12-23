import { type CSSProperties, useRef } from "react";
import { COLLEAGUES as COPY } from "@/data/pages/site";
import { PROFILE } from "@/data/profile";
import { RECOMMENDATIONS, type Recommendation } from "@/data/recommendations";
import { useMotion } from "@/shared/motion/scope";
import { hangTheReviews } from "./ropeMotion";

/** The card that hangs open when the page loads. */
const FIRST_OPEN = 2;

/** A clothes peg: a stick in front of the thread and a steel spring round it.
 *  Black on the white cards, white on the open one. */
function Peg({ light = false }: { light?: boolean }) {
    const [stick, grain, spring, coil, coilEdge] = light
        ? ["#fefefe", "#dfdfdf", "#8a8a8a", "#cdcccc", "#585959"]
        : ["#1d1d1d", "#585959", "#b7b7b7", "#dfdfdf", "#8a8a8a"];
    return (
        <svg className="peg" viewBox="0 0 34 68" aria-hidden="true">
            <path fill={stick} d="M10 5.5Q10 2 13.5 2h7Q24 2 24 5.5V60q0 6-7 6t-7-6Z" />
            <g fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path stroke={grain} strokeWidth="1.5" d="M12.3 23V6.5M12.3 45v13" />
                <path stroke="#8a8a8a" strokeWidth="1.5" d="M15 8.5h5.5M15 12.5h5.5M15 16.5h5.5M14.5 48h6" />
                <path stroke={spring} strokeWidth="2.4" d="M5 25.5H29M5 29.5H29M5 33.5H29M29 33.5 25.5 41.5H8.5L5 33.5" />
                <g fill={coil} stroke={coilEdge} strokeWidth="1.8">
                    <circle cx="5" cy="29.5" r="4.2" />
                    <circle cx="29" cy="29.5" r="4.2" />
                </g>
            </g>
        </svg>
    );
}

/** The review, with its marked sentence. */
function Marked({ text, highlight }: { text: string; highlight: string }) {
    const [before, after] = text.split(highlight);
    if (after === undefined) return <p>{text}</p>;
    return (
        <p>
            {before}
            <mark className="lit">{highlight}</mark>
            {after}
        </p>
    );
}

function Hanging({ review, index }: { review: Recommendation; index: number }) {
    const { name, role, title = role, text, highlight, size } = review;
    const [first, ...rest] = name.split(" ");
    const open = index === FIRST_OPEN;
    const id = `review-${index}`;
    const paragraphs = text.split("\n\n");
    return (
        <li className={open ? "hang on" : "hang"}>
            <div className="hc">
                <Peg />
                <button type="button" className="mini" aria-expanded={open} aria-controls={id}>
                    <b>
                        {first}
                        <u> {rest.join(" ")}</u>
                    </b>
                    <span>{title}</span>
                    <em aria-hidden="true">{paragraphs[0].slice(0, 160)}</em>
                </button>
            </div>
            <article className="full" id={id} tabIndex={-1} style={{ "--fs": `${size}px` } as CSSProperties}>
                <Peg light />
                <h3>
                    {name}
                    <span>{title}</span>
                </h3>
                {paragraphs.map((p) => (
                    <Marked key={p} text={p} highlight={highlight} />
                ))}
            </article>
        </li>
    );
}

export default function ReviewRope() {
    const rope = useRef<HTMLDivElement>(null);
    useMotion(rope, hangTheReviews);
    return (
        <section className="say" id="colleagues">
            <div className="sec">
                <h2 className="h2">{COPY.title}</h2>
                <p className="sub">
                    {COPY.lead[0]}
                    <a className="u" href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
                        LinkedIn
                    </a>
                    {COPY.lead[1]} <span className="tap">{COPY.tap}</span>
                </p>
            </div>
            <div ref={rope} className="rope" role="group" aria-label={COPY.rope}>
                <svg aria-hidden="true" fill="none">
                    <path data-line="shadow" stroke="#0f0f0f" strokeOpacity=".1" strokeWidth="8" transform="translate(0 7)" />
                    <path data-line="string" stroke="#00d4aa" strokeWidth="7" strokeLinecap="round" />
                    <path data-line="string-twist" stroke="#0f0f0f" strokeOpacity=".42" strokeWidth="1.6" strokeLinecap="round" />
                    <path data-line="thread" stroke="#00d4aa" strokeWidth="10" strokeLinejoin="round" strokeLinecap="round" />
                    <path data-line="twist" stroke="#0f0f0f" strokeOpacity=".42" strokeWidth="1.7" strokeLinecap="round" />
                </svg>
                <ul>
                    {RECOMMENDATIONS.map((review, i) => (
                        <Hanging key={review.name} review={review} index={i} />
                    ))}
                </ul>
            </div>
        </section>
    );
}
