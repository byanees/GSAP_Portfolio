import { useEffect, useId, useRef } from "react";
import { FIGURES } from "./postFigures";

/**
 * Editorial figures for blog posts.
 *
 * Deliberately a different visual language from the case study diagrams
 * (SystemDiagram): those are dark, looping blueprints of how a system is built;
 * these explain one idea inside a piece of reading, so they are ink on paper in
 * the site's neutral tokens (and follow dark mode), draw themselves in once when
 * scrolled to, and then hold still. Each one is the figure type that fits its
 * idea: a chart, a timeline, a sequence, a field-by-field breakdown.
 *
 * A post places one with an empty marker in its body HTML:
 *   <figure data-figure="redis-connections"></figure>
 */

/**
 * `thumb` renders the figure alone as a card thumbnail: no caption, no motion,
 * and hidden from assistive tech, since the card's title already says it.
 */
export default function PostFigure({ id, number = 1, thumb = false }: { id: string; number?: number; thumb?: boolean }) {
    const ref = useRef<HTMLElement>(null);
    const arrowId = `pf-arrow-${useId().replace(/:/g, "")}`;
    const fig = FIGURES[id];

    useEffect(() => {
        const root = ref.current;
        if (!root || !fig || thumb) return;
        if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

        let alive = true;
        let revert: (() => void) | undefined;
        (async () => {
            const gsap = (await import("gsap")).default;
            const ScrollTrigger = (await import("gsap/ScrollTrigger")).default;
            gsap.registerPlugin(ScrollTrigger);
            if (!alive) return;

            const ctx = gsap.context(() => {
                const q = gsap.utils.selector(root);
                const draw = q<SVGGeometryElement>("[data-pf-draw]:not(.is-dashed)");
                draw.forEach((el) => {
                    const len = el.getTotalLength();
                    gsap.set(el, { strokeDasharray: len, strokeDashoffset: len });
                });
                const fadeIn = q("[data-pf-in], [data-pf-draw].is-dashed");
                // Not every figure has both kinds, and GSAP warns about a tween
                // with nothing to animate, so each is added only when present.
                const tl = gsap.timeline({
                    defaults: { ease: "power3.out" },
                    scrollTrigger: { trigger: root, start: "top 80%", once: true },
                });
                if (draw.length) tl.to(draw, { strokeDashoffset: 0, duration: 0.9, stagger: 0.05, ease: "power2.inOut" }, 0);
                if (fadeIn.length) tl.from(fadeIn, { opacity: 0, y: 6, duration: 0.45, stagger: 0.025 }, 0.15);
            }, root);
            revert = () => ctx.revert();
        })();

        return () => {
            alive = false;
            revert?.();
        };
    }, [fig, thumb]);

    if (!fig) return null;

    return (
        <figure ref={ref} className={thumb ? "post-figure post-figure--thumb" : "post-figure"} aria-hidden={thumb || undefined}>
            {/* Scrolls sideways on phones, so it has to be reachable by keyboard. */}
            <div className="post-figure__canvas" tabIndex={thumb ? undefined : 0}>
                <svg
                    viewBox={`0 0 ${fig.w} ${fig.h}`}
                    className="post-figure__svg"
                    role={thumb ? undefined : "img"}
                    aria-label={thumb ? undefined : fig.label}
                >
                    <defs>
                        <marker id={arrowId} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                            <path d="M0 1 L9 5 L0 9 z" className="pf-arrow" />
                        </marker>
                    </defs>
                    {fig.render(arrowId)}
                </svg>
            </div>
            {!thumb && (
                <figcaption className="post-figure__caption">
                    <span className="post-figure__num">Fig. {number}</span>
                    {fig.caption}
                </figcaption>
            )}
        </figure>
    );
}
