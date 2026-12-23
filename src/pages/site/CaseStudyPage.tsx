import { Navigate, useParams } from "react-router-dom";
import { CASE_STUDIES, NOTE_PROJECTS } from "@/data/caseStudies";
import { crumbFor } from "@/data/navigation";
import { CASE_STUDY, MISSING } from "@/data/pages/site";
import PageMeta from "@/seo/PageMeta";
import { breadcrumbSchema, caseStudySchema, graph } from "@/seo/schema";
import { ogImageFor, pageTitle } from "@/seo/siteConfig";
import CaseStudyView from "@/shared/sections/work/CaseStudyView";
import MissingItem from "./MissingItem";

export default function CaseStudyPage() {
    const { slug } = useParams<{ slug: string }>();
    const study = CASE_STUDIES.find((c) => c.slug === slug);
    if (!study) {
        // Two projects moved into their notes. vercel.json sends the old address on
        // too, for anyone who arrives from outside.
        const [note] = Object.entries(NOTE_PROJECTS).find(([, project]) => project.slug === slug) ?? [];
        if (note) return <Navigate to={`/blog/${note}`} replace />;
        return <MissingItem title={MISSING.caseStudy} to="/portfolio" back={CASE_STUDY.back} />;
    }

    const path = `/portfolio/${study.slug}`;
    return (
        <>
            <PageMeta
                title={pageTitle(study.seoTitle ?? study.title)}
                description={study.metaDescription ?? study.summary}
                section={study.domain}
                tags={study.stack}
                path={path}
                image={ogImageFor("portfolio", study.slug)}
                imageAlt={study.title}
                ogType="article"
                jsonLd={graph(
                    caseStudySchema(study),
                    breadcrumbSchema([
                        { name: crumbFor("/portfolio"), path: "/portfolio" },
                        { name: study.title, path },
                    ]),
                )}
            />
            {/* A new study starts its model and its diagram from the beginning. */}
            <CaseStudyView key={study.slug} study={study} />
        </>
    );
}
