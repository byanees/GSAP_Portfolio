import { Link } from "react-router-dom";
import PageMeta from "@/seo/PageMeta";
import { TITLE_SUFFIX } from "@/seo/siteConfig";
import { BackIcon } from "@/shared/elements/icons";

/** An address under /portfolio or /blog that matches nothing. */
export default function MissingItem({ title, to, back }: { title: string; to: string; back: string }) {
    return (
        <div className="sec pg">
            <PageMeta title={`${title.replace(/\.$/, "")}${TITLE_SUFFIX}`} noindex />
            <Link className="back" to={to}>
                <BackIcon />
                {back}
            </Link>
            <h1 className="t-h1">{title}</h1>
        </div>
    );
}
