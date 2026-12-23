import { Link } from "react-router-dom";
import { CASE_STUDIES, type CaseStudy, type ModelName } from "@/data/caseStudies";
import { DIAGRAMS } from "@/data/diagrams";
import { CASE_STUDY as COPY } from "@/data/pages/site";
import { POSTS } from "@/data/posts";
import { postsForCaseStudy } from "@/data/related";
import StepDiagram from "@/shared/diagram/StepDiagram";
import { BackIcon } from "@/shared/elements/icons";
import WorkingModel from "@/shared/models/WorkingModel";
import NoteRows from "@/shared/sections/notes/NoteRows";
import { Facts, Results } from "./ProjectFacts";
import StudyLink from "./StudyLink";

/** Too wide to sit beside the title, so it goes under it. */
const WIDE_MODELS: ModelName[] = ["scheduler"];

/** Spelled out, so the build keeps their styles. */
const COLUMNS = ["", "n1", "n2", "n3", "n4"];

export default function CaseStudyView({ study }: { study: CaseStudy }) {
    const diagram = DIAGRAMS[study.slug];
    const related = postsForCaseStudy(study.slug);
    const notes = POSTS.filter((p) => related.includes(p.slug)).slice(0, 2);
    const next = CASE_STUDIES[(CASE_STUDIES.indexOf(study) + 1) % CASE_STUDIES.length];

    return (
        <div className="sec pg">
            <Link className="back" to="/portfolio">
                <BackIcon />
                {COPY.back}
            </Link>
            <div className={WIDE_MODELS.includes(study.model) ? "t-hd" : "t-hd sd"}>
                <div className="t-top">
                    <h1 className="t-h1">{study.title}</h1>
                    <p className="t-sum">{study.summary}</p>
                </div>
                <div className="t-wm">
                    <WorkingModel name={study.model} />
                </div>
            </div>
            <Results results={study.results} className={`t-res ${COLUMNS[study.results.length] ?? ""}`} />
            <section className="t-pr">
                <div>
                    <h2 className="h2">{COPY.problem}</h2>
                    <p className="t-big">{study.problem}</p>
                </div>
                <Facts project={study} />
            </section>
            {diagram ? (
                <section className="t-how">
                    <h2 className="h2">{diagram.title}</h2>
                    <StepDiagram diagram={diagram} className="t-st" />
                </section>
            ) : null}
            <section className="t-bl">
                <h2 className="h2">{COPY.built}</h2>
                <ul>
                    {study.built.map((item) => (
                        <li key={item}>{item}</li>
                    ))}
                </ul>
            </section>
            {notes.length ? <NoteRows title={COPY.notes} posts={notes} /> : null}
            <StudyLink study={next} label={COPY.next} />
        </div>
    );
}
