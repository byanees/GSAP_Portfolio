import { Link } from "react-router-dom";
import { CASE_STUDIES } from "@/data/caseStudies";
import { WORK as COPY } from "@/data/pages/site";
import { PROJECTS } from "@/data/projects";
import { GoIcon, OutIcon } from "@/shared/elements/icons";
import PillLink from "@/shared/elements/PillLink";
import { useCurrentSection } from "@/shared/hooks/useCurrentSection";
import WorkingModel from "@/shared/models/WorkingModel";

const EARLIER = "projects";
const INDEX = [...CASE_STUDIES.map((c) => ({ id: c.anchor, label: c.shortTitle })), { id: EARLIER, label: COPY.earlier }];
const IDS = INDEX.map((entry) => entry.id);

const firstSentence = (text: string) => text.split(/(?<=[.!?])\s/)[0];

function SideList() {
    // A line just above the middle of the screen: whichever project crosses it.
    const current = useCurrentSection(IDS, "-45% 0px -54% 0px");
    return (
        <nav className="jc" aria-label={COPY.index}>
            <ol>
                {INDEX.map(({ id, label }) => (
                    <li key={id}>
                        <a href={`#${id}`} aria-current={id === current ? "true" : undefined}>
                            {label}
                        </a>
                    </li>
                ))}
            </ol>
        </nav>
    );
}

export default function WorkList() {
    return (
        <div className="sec pg">
            <h1 className="h1">{COPY.title}</h1>
            <p className="sub">{COPY.lead}</p>
            <div className="wk">
                <SideList />
                <div className="wk-l">
                    {CASE_STUDIES.map((c) => (
                        <article key={c.slug} className="pj" id={c.anchor}>
                            <header className="pj-h">
                                <h2>
                                    <Link to={`/portfolio/${c.slug}`}>{c.title}</Link>
                                </h2>
                                <p>
                                    <b>{c.outcome.value}</b> {c.outcome.label}
                                </p>
                            </header>
                            <WorkingModel name={c.model} />
                            <div className="pj-f">
                                <p>{firstSentence(c.summary)}</p>
                                <PillLink kind="b2" to={`/portfolio/${c.slug}`} label={COPY.read} icon={<GoIcon />} />
                            </div>
                        </article>
                    ))}
                    <section className="old" id={EARLIER}>
                        <h2 className="h2">{COPY.earlier}</h2>
                        <ul>
                            {PROJECTS.map(({ slug, title, href, row }) => (
                                <li key={slug}>
                                    <h3>
                                        {href ? (
                                            <a href={href} target="_blank" rel="noopener noreferrer">
                                                {title}
                                                <OutIcon />
                                            </a>
                                        ) : (
                                            title
                                        )}
                                    </h3>
                                    <p>
                                        {row.line}
                                        <span>{row.when}</span>
                                    </p>
                                    <p className="o-n">
                                        <b>{row.result.value}</b>
                                        {row.result.label}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    </section>
                </div>
            </div>
        </div>
    );
}
