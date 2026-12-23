import { type CSSProperties, useRef } from "react";
import { EXPERIENCE_COPY as COPY } from "@/data/pages/site";
import { EXPERIENCE, type ExperienceItem } from "@/data/profile";
import { ChevronIcon } from "@/shared/elements/icons";
import { useMotion } from "@/shared/motion/scope";
import { turnTheWheel } from "./wheelMotion";

const inNewTab = { target: "_blank", rel: "noopener noreferrer" };

/** Drawn height of each logo, so wide wordmarks and square marks weigh the same. */
const LOGO_HEIGHT: Record<string, number> = {
    "Systems Limited": 46,
    "Axian Group": 56,
    "Axontick Technologies": 60,
    LantroTech: 64,
    Bytewise: 30,
};

function RoleCard({ role, place }: { role: ExperienceItem; place: number }) {
    return (
        <article className={role.current ? "role-card" : "role-card lite"} style={{ "--d": place } as CSSProperties}>
            <p className="top">
                <span>{role.period}</span>
                <span>{role.location}</span>
            </p>
            <div className="logos">
                {role.logos?.map((logo) => (
                    <a key={logo.name} href={logo.url} aria-label={`${logo.name} website (opens in a new tab)`} {...inNewTab}>
                        <img
                            src={logo.src}
                            width={logo.width}
                            height={logo.height}
                            alt=""
                            loading="lazy"
                            style={{ "--h": `${LOGO_HEIGHT[logo.name] ?? 48}px` } as CSSProperties}
                        />
                    </a>
                ))}
            </div>
            <h3>{role.company}</h3>
            {/* A div: the payroll line under the role is a block of its own. */}
            <div className="who">
                {role.role}
                {role.payroll ? (
                    <span className="payr">
                        {COPY.payroll}
                        <a href={role.payroll.url} aria-label={`${role.payroll.name} website (opens in a new tab)`} {...inNewTab}>
                            <img {...role.payroll.logo} alt="" loading="lazy" />
                        </a>
                    </span>
                ) : null}
            </div>
            <p className="what">{role.summary}</p>
        </article>
    );
}

const Dots = () => (
    <span className="dots" aria-hidden="true">
        {EXPERIENCE.map((role, i) => (
            <i key={role.company} className={i === 0 ? "on" : undefined} />
        ))}
    </span>
);

export default function ExperienceWheel() {
    const root = useRef<HTMLElement>(null);
    useMotion(root, turnTheWheel);
    const n = EXPERIENCE.length;

    return (
        <section ref={root} className="sec" id="experience">
            <h2 className="h2">{COPY.title}</h2>
            <p className="sub">{COPY.lead}</p>
            <div className="swipe">
                <p>
                    {COPY.swipe} <ChevronIcon />
                </p>
                <Dots />
            </div>
            <div className="fan" tabIndex={0} role="group" aria-label={COPY.wheel(n)}>
                {EXPERIENCE.map((role, i) => (
                    // The first card in front, the last just to its left.
                    <RoleCard key={role.company} role={role} place={i > n / 2 ? i - n : i} />
                ))}
            </div>
            <div className="step">
                <p>{COPY.drag}</p>
                <Dots />
            </div>
        </section>
    );
}
