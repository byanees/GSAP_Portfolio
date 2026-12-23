import { crumbFor } from "@/data/navigation";
import PageMeta from "@/seo/PageMeta";
import { blogListSchema, breadcrumbSchema, graph } from "@/seo/schema";
import { ROUTE_META } from "@/seo/siteConfig";
import NoteList from "@/shared/sections/notes/NoteList";

export default function NotesPage() {
    const { title, description } = ROUTE_META["/blog"];
    return (
        <>
            <PageMeta
                title={title}
                description={description}
                path="/blog"
                jsonLd={graph(blogListSchema(), breadcrumbSchema([{ name: crumbFor("/blog"), path: "/blog" }]))}
            />
            <NoteList />
        </>
    );
}
