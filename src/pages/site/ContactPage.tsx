import { crumbFor } from "@/data/navigation";
import { CONTACT } from "@/data/pages/contact";
import { LETTER } from "@/data/pages/site";
import PageMeta from "@/seo/PageMeta";
import { breadcrumbSchema, contactPageSchema, graph } from "@/seo/schema";
import { ROUTE_META } from "@/seo/siteConfig";
import ContactFrame from "@/shared/sections/letter/ContactFrame";

export default function ContactPage() {
    const { title, description } = ROUTE_META["/contact"];
    return (
        <>
            <PageMeta
                title={title}
                description={description}
                path="/contact"
                jsonLd={graph(contactPageSchema(), breadcrumbSchema([{ name: crumbFor("/contact"), path: "/contact" }]))}
            />
            <div className="sec pg cpg">
                <h1 className="h1">{CONTACT.title}</h1>
                <p className="sub">{LETTER.lead}</p>
                <ContactFrame />
            </div>
        </>
    );
}
