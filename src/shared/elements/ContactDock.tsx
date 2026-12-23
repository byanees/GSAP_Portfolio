import { useRef } from "react";
import { Link } from "react-router-dom";
import { CONTACT_DOCK } from "@/data/layout";
import { ChatIcon } from "@/shared/elements/icons";
import { type Scope, useMotion } from "@/shared/motion/scope";

/** How long the page must be still before the button comes back. */
const STILL = 400;
/** Anything it must not rest on. */
const KEEP_CLEAR = "main .btn, main button, main input, main textarea, footer";

/** Out of sight at the top of a page, while the page is scrolled down, and
 *  wherever it would sit on a button or the footer. */
function keepClear(dock: HTMLElement, scope: Scope) {
    let lastY = window.scrollY;
    let still = 0;

    const settle = () => {
        const left = dock.offsetLeft - 8;
        const top = dock.offsetTop - 8;
        const covers = [...document.querySelectorAll(KEEP_CLEAR)].some((el) => {
            const r = el.getBoundingClientRect();
            return r.width > 0 && r.right > left && r.bottom > top && r.left < window.innerWidth && r.top < window.innerHeight;
        });
        dock.classList.toggle("away", window.scrollY <= 100 || covers);
    };

    scope.on(
        window,
        "scroll",
        () => {
            const y = window.scrollY;
            if (y <= 100 || (y > lastY && !scope.calm)) dock.classList.add("away");
            lastY = y;
            window.clearTimeout(still);
            still = scope.wait(settle, STILL);
        },
        { passive: true },
    );
    scope.on(window, "resize", settle);
    settle();
}

/** A way to the contact page from anywhere, so someone halfway down a case
 *  study does not have to look for it. A round button that opens to its label
 *  on hover or focus. Hidden, it can still be reached with Tab, which shows it. */
export default function ContactDock() {
    const dock = useRef<HTMLAnchorElement>(null);
    useMotion(dock, keepClear);

    return (
        <Link ref={dock} to="/contact" className="dock away" aria-label={`${CONTACT_DOCK.label}: go to the contact page`}>
            <span className="dock-l" aria-hidden="true">
                {CONTACT_DOCK.label}
            </span>
            <span className="dock-i">
                <ChatIcon size={20} />
            </span>
        </Link>
    );
}
