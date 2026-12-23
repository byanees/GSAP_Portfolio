import { type ReactNode, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { CASE_STUDIES } from "@/data/caseStudies";
import { CTA, HOME_SECTIONS, SOCIALS } from "@/data/navigation";
import { POSTS } from "@/data/posts";
import { PROFILE } from "@/data/profile";
import { CloseIcon, CopyIcon, DownloadIcon, OutIcon, SearchIcon } from "@/shared/elements/icons";
import { useCopyEmail } from "@/shared/hooks/useBriefly";
import PillDialog from "./PillDialog";

const inNewTab = { target: "_blank", rel: "noopener noreferrer" };
/** Only the profiles that have an address. */
const PROFILES = SOCIALS.filter((s) => s.href);

type Page = { label: string; to: string; inside: { label: string; link: ReactNode }[] };
const inner = (label: string, to: string) => ({ label, link: <Link to={to}>{label}</Link> });

const PAGES: Page[] = [
    { label: "Home", to: "/", inside: HOME_SECTIONS.map((s) => inner(s.label, `/#${s.id}`)) },
    { label: "Portfolio", to: "/portfolio", inside: CASE_STUDIES.map((c) => inner(c.shortTitle, `/portfolio/${c.slug}`)) },
    { label: "Blog", to: "/blog", inside: POSTS.map((p) => inner(p.shortTitle, `/blog/${p.slug}`)) },
    {
        label: "Contact",
        to: "/contact",
        inside: [
            { label: PROFILE.email, link: <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a> },
            { label: PROFILE.phone, link: <a href={PROFILE.phoneHref}>{PROFILE.phone}</a> },
            ...PROFILES.map((s) => ({
                label: s.label,
                link: (
                    <a href={s.href} {...inNewTab}>
                        {s.label}
                    </a>
                ),
            })),
        ],
    },
];

type Props = {
    open: boolean;
    /** The page being read, or undefined on an unknown address. */
    current?: string;
    shortcut: string;
    onClose: () => void;
    onSearch: () => void;
};

function MenuPanel({ current, shortcut, onClose, onSearch }: Omit<Props, "open">) {
    const here = Math.max(
        0,
        PAGES.findIndex((p) => p.to === current),
    );
    /** The page whose contents are listed. */
    const [peek, setPeek] = useState(here);
    const [copyLabel, copy] = useCopyEmail("Copy email");
    const pages = useRef<HTMLElement>(null);
    const timer = useRef(0);

    useEffect(() => {
        pages.current?.querySelector<HTMLElement>("a.on")?.focus({ preventScroll: true });
        return () => window.clearTimeout(timer.current);
    }, []);

    return (
        <>
            <div className="nd-h">
                <Link className="mark" to="/" aria-label="Home">
                    {PROFILE.initials}
                </Link>
                <button type="button" className="nd-s" onClick={onSearch}>
                    <SearchIcon />
                    Search the site
                    <kbd>{shortcut}</kbd>
                </button>
                <button type="button" className="nd-x" onClick={onClose} aria-label="Close menu">
                    <CloseIcon />
                </button>
            </div>
            <div className="mn-b">
                <nav ref={pages} className="mn-p" aria-label="Pages">
                    {PAGES.map((p, i) => (
                        <Link
                            key={p.to}
                            to={p.to}
                            className={i === peek ? "on" : undefined}
                            aria-current={p.to === current ? "page" : undefined}
                            onFocus={() => setPeek(i)}
                            onPointerEnter={() => {
                                timer.current = window.setTimeout(() => setPeek(i), 60);
                            }}
                            onPointerLeave={() => window.clearTimeout(timer.current)}
                        >
                            {p.label}
                        </Link>
                    ))}
                </nav>
                <div className="mn-i">
                    <ul aria-label={`In ${PAGES[peek].label}`}>
                        {PAGES[peek].inside.map((item) => (
                            <li key={item.label}>{item.link}</li>
                        ))}
                    </ul>
                </div>
            </div>
            <div className="mn-f">
                <button type="button" onClick={copy}>
                    <span>{copyLabel}</span>
                    <CopyIcon />
                </button>
                <a href={PROFILE.cvUrl} {...inNewTab}>
                    {CTA.downloadCv}
                    <DownloadIcon />
                </a>
                {PROFILES.map((s) => (
                    <a key={s.label} href={s.href} {...inNewTab}>
                        {s.label}
                        <OutIcon size={16} />
                    </a>
                ))}
            </div>
        </>
    );
}

/** The menu: four pages, and what is inside the one being pointed at. */
export default function MenuDialog({ open, ...rest }: Props) {
    return (
        <PillDialog open={open} onClose={rest.onClose} className="mnu" label="Menu">
            {open ? <MenuPanel {...rest} /> : null}
        </PillDialog>
    );
}
