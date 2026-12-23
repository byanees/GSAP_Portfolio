import { Link } from "react-router-dom";
import type { CaseStudy } from "@/data/caseStudies";

/** The wide black link that closes a case study or a note. */
export default function StudyLink({ study, label }: { study: CaseStudy; label: string }) {
    return (
        <Link className="nx dark" to={`/portfolio/${study.slug}`}>
            <span>{label}</span>
            <b>{study.title}</b>
            <em>
                <strong>{study.outcome.value}</strong> {study.outcome.label}
            </em>
        </Link>
    );
}
