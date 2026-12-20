import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { ABOUT } from "@/data/pages/about";
import { PROFILE } from "@/data/profile";

type Killable = { kill?: () => void };

const timeFormat = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: PROFILE.timezoneId });
const hourFormat = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", hourCycle: "h23", timeZone: PROFILE.timezoneId });

/** The current time, or null before hydration: the prerendered HTML cannot
 *  know when, or where, it will be read. */
function useNow() {
    const [now, setNow] = useState<Date | null>(null);
    useEffect(() => {
        const tick = () => setNow(new Date());
        tick();
        const id = window.setInterval(tick, 30_000);
        return () => window.clearInterval(id);
    }, []);
    return now;
}

/** Daytime in Islamabad. */
const isDaytime = (now: Date) => {
    const hour = Number(hourFormat.format(now));
    return hour >= 6 && hour < 18;
};

/** "5 hours ahead of you", from the two wall clocks, so daylight saving on the
 *  visitor's side is already counted. */
function offsetFromVisitor(now: Date) {
    const there = new Date(now.toLocaleString("en-US", { timeZone: PROFILE.timezoneId }));
    const here = new Date(now.toLocaleString("en-US"));
    const gap = Math.round((there.getTime() - here.getTime()) / 60_000);
    if (gap === 0) return ABOUT.portrait.sameTime;
    const h = Math.floor(Math.abs(gap) / 60);
    const m = Math.abs(gap) % 60;
    const hours = h ? `${h} ${h === 1 && !m ? "hour" : m ? "h" : "hours"}` : "";
    return ABOUT.portrait.offset([hours, m ? `${m} min` : ""].filter(Boolean).join(" "), gap > 0);
}

/** One of the two photos: the wide banner, or a 5:4 crop where the card stacks. */
function Photo({ base, alt, className, onLoad }: { base: string; alt: string; className?: string; onLoad?: () => void }) {
    return (
        <picture>
            <source media="(max-width: 991px)" srcSet={`${base}-sm.webp`} width={1200} height={960} />
            <img
                className={className}
                src={`${base}-1400.webp`}
                srcSet={`${base}-1400.webp 1400w, ${base}-2400.webp 2400w`}
                sizes="(max-width: 1400px) 100vw, 1320px"
                width={2400}
                height={1050}
                alt={alt}
                onLoad={onLoad}
            />
        </picture>
    );
}

/**
 * The About page portrait. One caption line gives the time in Islamabad and
 * how far that is from the visitor, and the photo follows the same clock: golden hour while it is day in Islamabad, blue hour
 * at night. Hovering, or the button, shows the other one.
 *
 * The night photo is the one prerendered; the day photo mounts over it after
 * hydration and fades in once loaded, so the card is never empty.
 *
 * Motion, all skipped under prefers-reduced-motion:
 * - on entry, the frame opens from the centre while the photo settles
 * - on scroll, the photo drifts slightly slower than its frame
 */
export default function AboutPortrait() {
    const frameRef = useRef<HTMLElement>(null);
    const now = useNow();
    const [swapped, setSwapped] = useState(false);
    const [dayLoaded, setDayLoaded] = useState(false);
    const showDay = (now !== null && isDaytime(now)) !== swapped;

    // Mouse only: a tap also fires these, and would undo the button's own click.
    // It takes real movement, because scrolling the card under a still cursor
    // fires pointer events too, and that visitor should see the right photo.
    const cursor = useRef<{ x: number; y: number; moved: boolean } | null>(null);
    const onPointerMove = (e: ReactPointerEvent) => {
        if (e.pointerType !== "mouse" || cursor.current?.moved) return;
        const { clientX: x, clientY: y } = e;
        const last = cursor.current;
        const moved = last !== null && (last.x !== x || last.y !== y);
        cursor.current = { x, y, moved };
        if (moved) setSwapped(true);
    };
    const onPointerLeave = (e: ReactPointerEvent) => {
        if (e.pointerType !== "mouse") return;
        cursor.current = null;
        setSwapped(false);
    };

    useEffect(() => {
        const frame = frameRef.current;
        if (!frame || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

        let mounted = true;
        const created: Killable[] = [];

        (async () => {
            const gsap = (await import("gsap")).default;
            const ScrollTrigger = (await import("gsap/ScrollTrigger")).default;
            gsap.registerPlugin(ScrollTrigger);
            if (!mounted) return;

            const layer = frame.querySelector<HTMLElement>(".about-portrait__layer");
            const caption = frame.querySelector<HTMLElement>(".about-portrait__caption");
            const radius = getComputedStyle(frame).borderTopLeftRadius;

            const reveal = gsap.timeline({
                scrollTrigger: { trigger: frame, start: "top 85%", once: true },
                defaults: { ease: "power3.out" },
            });
            reveal
                .from(frame, { clipPath: `inset(10% 16% 10% 16% round ${radius})`, duration: 1.2, ease: "power4.inOut" })
                .from(layer, { scale: 1.14, duration: 1.4 }, 0)
                .from(caption, { opacity: 0, y: 12, duration: 0.6 }, 0.55)
                // Leaves no inline clip-path behind, so the CSS radius owns the corners.
                .set(frame, { clearProps: "clipPath" });
            created.push(reveal as Killable);

            const drift = gsap.fromTo(
                layer,
                { yPercent: -1.5 },
                {
                    yPercent: 1.5,
                    ease: "none",
                    scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true },
                },
            );
            created.push(drift as Killable);

            for (const t of [reveal, drift]) {
                const st = (t as unknown as { scrollTrigger?: Killable }).scrollTrigger;
                if (st) created.push(st);
            }
        })();

        return () => {
            mounted = false;
            created.forEach((c) => c?.kill?.());
        };
    }, []);

    return (
        <figure ref={frameRef} className="about-portrait" onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
            <div className="about-portrait__media">
                <div className="about-portrait__layer">
                    <Photo base={PROFILE.portrait.night} alt={`Portrait of ${PROFILE.name}`} />
                    {now !== null ? (
                        <Photo
                            base={PROFILE.portrait.day}
                            alt=""
                            className={`about-portrait__day${showDay && dayLoaded ? " is-on" : ""}`}
                            onLoad={() => setDayLoaded(true)}
                        />
                    ) : null}
                </div>
            </div>

            <div className="about-portrait__bar">
                <figcaption className="about-portrait__caption">
                    <strong>{now ? ABOUT.portrait.clock(timeFormat.format(now).toLowerCase()) : PROFILE.location}</strong>
                    <span>{now ? offsetFromVisitor(now) : PROFILE.timezone}</span>
                </figcaption>
                <button type="button" className="about-portrait__toggle" onClick={() => setSwapped((s) => !s)}>
                    {showDay ? ABOUT.portrait.showNight : ABOUT.portrait.showDay}
                </button>
            </div>
        </figure>
    );
}
