import type { ProjectFacts as Project, Result } from "@/data/caseStudies";
import { CASE_STUDY } from "@/data/pages/site";

const LABELS = CASE_STUDY.facts;

export function Results({ results, className = "t-res" }: { results: Result[]; className?: string }) {
    return (
        <dl className={className}>
            {results.map((r) => (
                <div key={r.label}>
                    <dt>{r.value}</dt>
                    <dd>{r.label}</dd>
                </div>
            ))}
        </dl>
    );
}

export function Facts({ project }: { project: Project }) {
    const facts = [
        [LABELS.company, project.company],
        [LABELS.role, project.role],
        [LABELS.years, project.period.replace(" - ", " to ")],
        [LABELS.region, project.region],
        [LABELS.stack, project.stack.join(", ")],
    ];
    return (
        <dl className="t-fx">
            {facts.map(([label, value]) =>
                value ? (
                    <div key={label}>
                        <dt>{label}</dt>
                        <dd>{value}</dd>
                    </div>
                ) : null,
            )}
        </dl>
    );
}
