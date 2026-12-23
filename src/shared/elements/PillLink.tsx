import type { ReactNode } from "react";
import { Link } from "react-router-dom";

/** The words of a pill button, twice: the second copy rolls up on hover. */
export function PillLabel({ children }: { children: string }) {
    return (
        <span className="lab">
            <b>{children}</b>
            <b aria-hidden="true">{children}</b>
        </span>
    );
}

type Props = {
    label: string;
    icon: ReactNode;
    /** "b1" is the filled button, "b2" the light one. */
    kind: "b1" | "b2";
    /** A page of this site. */
    to?: string;
    /** Anything else: another site or the CV, in a new tab, or a mail link. */
    href?: string;
};

/** A pill with its icon in a round chip. */
export default function PillLink({ label, icon, kind, to, href }: Props) {
    const inside = (
        <>
            <PillLabel>{label}</PillLabel>
            <span className="chip">{icon}</span>
        </>
    );
    if (to)
        return (
            <Link className={`btn ${kind}`} to={to}>
                {inside}
            </Link>
        );
    return (
        <a className={`btn ${kind}`} href={href} {...(href?.startsWith("mailto:") ? {} : { target: "_blank", rel: "noopener noreferrer" })}>
            {inside}
        </a>
    );
}
