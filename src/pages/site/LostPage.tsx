import { useSyncExternalStore } from "react";
import { Link, useLocation } from "react-router-dom";
import { PAGES } from "@/data/navigation";
import { NOT_FOUND } from "@/data/pages/notFound";
import { PROFILE } from "@/data/profile";
import PageMeta from "@/seo/PageMeta";
import { TITLE_SUFFIX } from "@/seo/siteConfig";
import { GoIcon, SendIcon } from "@/shared/elements/icons";
import PillLink from "@/shared/elements/PillLink";

const subscribe = () => () => {};

/** The 404: a milestone that fell over, and the ones still standing. */
export default function LostPage() {
    const { pathname } = useLocation();
    // One file answers for every lost address, so only the browser knows which it is.
    const lost = useSyncExternalStore(
        subscribe,
        () => pathname,
        () => "",
    );
    const { report } = NOT_FOUND;
    const mail = `mailto:${PROFILE.email}?subject=${encodeURIComponent(report.subject)}&body=${encodeURIComponent(report.body(lost))}`;
    return (
        <>
            <PageMeta title={`${NOT_FOUND.title}${TITLE_SUFFIX}`} description={NOT_FOUND.description} noindex />
            <div className="sec pg l-pg">
                <div className="l-top">
                    <div>
                        <h1 className="h1">{NOT_FOUND.heading}</h1>
                        <p className="sub">{NOT_FOUND.lead}</p>
                        <div className="acts">
                            <PillLink kind="b1" to="/" label={NOT_FOUND.home} icon={<GoIcon />} />
                            <PillLink kind="b2" href={mail} label={report.label} icon={<SendIcon />} />
                        </div>
                    </div>
                    <div className="l-fell" aria-hidden="true">
                        <div className="l-stone">
                            <b>404</b>
                        </div>
                    </div>
                </div>
                <nav className="l-road" aria-label={NOT_FOUND.linksLabel}>
                    {PAGES.map(({ to, label }) => (
                        <Link key={to} className="l-stone" to={to}>
                            <b>{to === "/" ? "Home" : label}</b>
                            <span>{NOT_FOUND.destinations[to]}</span>
                        </Link>
                    ))}
                </nav>
            </div>
        </>
    );
}
