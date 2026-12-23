import { useParams } from "react-router-dom";
import { crumbFor } from "@/data/navigation";
import { MISSING, NOTE } from "@/data/pages/site";
import { POSTS } from "@/data/posts";
import PageMeta from "@/seo/PageMeta";
import { blogPostingSchema, breadcrumbSchema, graph } from "@/seo/schema";
import { ogImageFor, pageTitle } from "@/seo/siteConfig";
import NoteView from "@/shared/sections/notes/NoteView";
import MissingItem from "./MissingItem";

export default function NotePage() {
    const { slug } = useParams<{ slug: string }>();
    const post = POSTS.find((p) => p.slug === slug);
    if (!post) return <MissingItem title={MISSING.note} to="/blog" back={NOTE.back} />;

    const path = `/blog/${post.slug}`;
    return (
        <>
            <PageMeta
                title={pageTitle(post.title)}
                description={post.metaDescription ?? post.excerpt}
                path={path}
                image={ogImageFor("blog", post.slug)}
                imageAlt={post.title}
                ogType="article"
                publishedTime={post.date}
                modifiedTime={post.updated ?? post.date}
                section={post.category}
                tags={post.tags}
                jsonLd={graph(
                    blogPostingSchema(post),
                    breadcrumbSchema([
                        { name: crumbFor("/blog"), path: "/blog" },
                        { name: post.title, path },
                    ]),
                )}
            />
            <NoteView key={post.slug} post={post} />
        </>
    );
}
