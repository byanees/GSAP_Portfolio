import { crumbFor } from "@/data/navigation";
import PageMeta from "@/seo/PageMeta";
import { breadcrumbSchema, graph, portfolioListSchema } from "@/seo/schema";
import { ROUTE_META } from "@/seo/siteConfig";
import WorkList from "@/shared/sections/work/WorkList";

export default function WorkPage() {
    const { title, description } = ROUTE_META["/portfolio"];
    return (
        <>
            <PageMeta
                title={title}
                description={description}
                path="/portfolio"
                jsonLd={graph(portfolioListSchema(), breadcrumbSchema([{ name: crumbFor("/portfolio"), path: "/portfolio" }]))}
            />
            <WorkList />
        </>
    );
}
