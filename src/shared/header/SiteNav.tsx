import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Link, useLocation } from "react-router-dom";
import { PAGES } from "@/data/navigation";
import { PROFILE } from "@/data/profile";
import { SearchIcon } from "@/shared/elements/icons";
import MenuDialog from "./MenuDialog";
import { useScrollLock, useScrollProgress } from "./nav";
import SearchDialog from "./SearchDialog";

const onMac = () => /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
const never = () => () => {};

/** Someone typing in a field means the letter, not the shortcut. */
const isTyping = () => {
    const el = document.activeElement;
    return el instanceof HTMLTextAreaElement || (el instanceof HTMLInputElement && el.type !== "range");
};

/** The pill at the top of every page. It opens into the menu, or into search. */
export default function SiteNav({ label }: { label?: string }) {
    const { pathname } = useLocation();
    const [panel, setPanel] = useState<"menu" | "search" | null>(null);
    const ring = useRef<SVGCircleElement>(null);
    const shortcut = useSyncExternalStore(
        never,
        () => (onMac() ? "⌘ K" : "Ctrl K"),
        () => "Ctrl K",
    );
    // Each panel closes only itself: when search opens from the menu, the menu's
    // own close event arrives after search is already up.
    const closeMenu = useCallback(() => setPanel((p) => (p === "menu" ? null : p)), []);
    const closeSearch = useCallback(() => setPanel((p) => (p === "search" ? null : p)), []);

    const page = label ? undefined : PAGES.find((p) => (p.to === "/" ? pathname === "/" : `${pathname}/`.startsWith(`${p.to}/`)));

    useScrollLock(panel !== null);
    useScrollProgress(useCallback((p: number) => ring.current?.setAttribute("stroke-dasharray", `${(p * 100).toFixed(1)} 100`), []));

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") setPanel((p) => (p === "search" ? null : "search"));
            else if (e.key === "/" && !e.metaKey && !e.ctrlKey && !e.altKey && !isTyping()) setPanel("search");
            else return;
            e.preventDefault();
        };
        window.addEventListener("keydown", onKey);
        const onBack = () => setPanel(null);
        window.addEventListener("popstate", onBack);
        return () => {
            window.removeEventListener("keydown", onKey);
            window.removeEventListener("popstate", onBack);
        };
    }, []);

    return (
        <header>
            <div className="nav">
                <div className="pill">
                    <Link className="mark" to="/" aria-label="Home">
                        {PROFILE.initials}
                    </Link>
                    <span className="now">
                        <i />
                        {label ?? page?.label}
                    </span>
                    <nav className="links" aria-label="Main">
                        {PAGES.filter((p) => !p.hideInMenu).map((p) => (
                            <Link key={p.to} to={p.to} aria-current={p === page ? "page" : undefined}>
                                {p.label}
                            </Link>
                        ))}
                    </nav>
                    <button
                        type="button"
                        className="find"
                        onClick={() => setPanel("search")}
                        aria-label="Search the site"
                        aria-keyshortcuts="Control+K Meta+K /"
                    >
                        <SearchIcon />
                        <kbd>{shortcut}</kbd>
                    </button>
                    <button type="button" className="burger" onClick={() => setPanel("menu")} aria-label="Menu" aria-haspopup="dialog">
                        <svg viewBox="0 0 42 42" aria-hidden="true">
                            <circle cx="21" cy="21" r="19.5" fill="none" stroke="#333" strokeWidth="2" />
                            {/* Fills as the page is read. */}
                            <circle
                                ref={ring}
                                cx="21"
                                cy="21"
                                r="19.5"
                                pathLength="100"
                                fill="none"
                                stroke="#00d4aa"
                                strokeWidth="2"
                                strokeDasharray="0 100"
                                transform="rotate(-90 21 21)"
                            />
                        </svg>
                        <i />
                        <i />
                    </button>
                </div>
            </div>
            <MenuDialog
                open={panel === "menu"}
                current={page?.to}
                shortcut={shortcut}
                onClose={closeMenu}
                onSearch={() => setPanel("search")}
            />
            <SearchDialog open={panel === "search"} onClose={closeSearch} />
        </header>
    );
}
