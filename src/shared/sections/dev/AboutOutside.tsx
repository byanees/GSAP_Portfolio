import { useCallback, useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { ABOUT } from "@/data/pages/about";
import Eyebrow from "./Eyebrow";
import FifaScene from "./outside/FifaScene";
import WeightStack from "./outside/WeightStack";
import { createFifaTimeline } from "./outside/fifaTimeline";
import { playClass, prefersStill, usePlayWhenSeen } from "./outside/play";
import { CricketScene, TrailScene } from "./outside/scenes";
import { SHELF } from "./outside/shelf";

const COPY = ABOUT.outside;
type Interest = (typeof COPY.interests)[number];

/** Full class names, so the CSS purge can see them. */
const CARD_CLASS: Record<Interest["key"], string> = {
    gym: "hobby hobby--gym",
    cricket: "hobby hobby--cricket",
    fifa: "hobby hobby--fifa",
    trail: "hobby hobby--trail",
};

/** A card whose scene plays once when first seen, then again on hover or tap. */
function SceneCard({ interest, play, children }: { interest: Interest; play?: (card: HTMLElement) => void; children: ReactNode }) {
    const ref = useRef<HTMLElement>(null);
    const start = useCallback(() => {
        if (ref.current) play?.(ref.current);
    }, [play]);
    usePlayWhenSeen(ref, start);

    return (
        <article ref={ref} className={CARD_CLASS[interest.key]} data-reveal onPointerEnter={start} onClick={start}>
            <h3 className="hobby__name">{interest.name}</h3>
            <p className="hobby__detail">{interest.detail}</p>
            {children}
        </article>
    );
}

const playCricket = (card: HTMLElement) => playClass(card, 3200);
const playTrail = (card: HTMLElement) => playClass(card, 2700);

function FifaCard({ interest }: { interest: Interest }) {
    const svg = useRef<SVGSVGElement>(null);
    const timeline = useRef<gsap.core.Timeline | null>(null);

    useEffect(
        () => () => {
            timeline.current?.kill();
            timeline.current = null;
        },
        [],
    );

    const play = useCallback(async () => {
        if (prefersStill()) return;
        const { gsap } = await import("gsap");
        if (!svg.current) return;
        timeline.current ??= createFifaTimeline(gsap, svg.current);
        if (!timeline.current.isActive()) timeline.current.restart();
    }, []);

    return (
        <SceneCard interest={interest} play={play}>
            <FifaScene svgRef={svg} />
        </SceneCard>
    );
}

function ShelfItem({ item, index }: { item: (typeof COPY.quiet.items)[number]; index: number }) {
    const ref = useRef<HTMLLIElement>(null);
    const play = useCallback(() => playClass(ref.current, 1900), []);
    usePlayWhenSeen(ref, play, 300 + index * 260);
    const { width, art } = SHELF[item.key];

    return (
        <li ref={ref} className="shelf__item" style={{ "--width": width } as CSSProperties} onPointerEnter={play} onClick={play}>
            {art}
            <span className="shelf__label">{item.label}</span>
        </li>
    );
}

/** Life away from work: a photo and a mosaic of small illustrated cards. */
export default function AboutOutside() {
    const { eyebrow, title, lead, photo, interests, quiet } = COPY;
    const [gym, cricket, fifa, trail] = interests;
    return (
        <section className="outside pt-120 pb-120 border-top-100" aria-labelledby="outside-title">
            <div className="container">
                <div className="row g-4 align-items-end pb-40">
                    <div className="col-lg-6">
                        <Eyebrow>{eyebrow}</Eyebrow>
                        <h2 id="outside-title" className="h3 mb-0">
                            {title}
                        </h2>
                    </div>
                    <div className="col-lg-5 ms-auto text-lg-end">
                        <p className="section-lead neutral-500 mb-0 ms-lg-auto">{lead}</p>
                    </div>
                </div>

                <div className="outside__grid" data-reveal-group>
                    <img
                        className="outside__photo"
                        src={`${photo.src}-640.webp`}
                        srcSet={`${photo.src}-640.webp 640w, ${photo.src}-1120.webp 1120w`}
                        sizes="(max-width: 639px) 100vw, (max-width: 991px) 50vw, 450px"
                        width={1120}
                        height={1400}
                        alt={photo.alt}
                        loading="lazy"
                        decoding="async"
                        data-reveal
                    />

                    <SceneCard interest={gym}>
                        <WeightStack />
                    </SceneCard>
                    <SceneCard interest={cricket} play={playCricket}>
                        <CricketScene />
                    </SceneCard>
                    <FifaCard interest={fifa} />
                    <SceneCard interest={trail} play={playTrail}>
                        <TrailScene />
                    </SceneCard>

                    <article className="hobby hobby--quiet" data-reveal>
                        <h3 className="hobby__name">{quiet.name}</h3>
                        <ul className="shelf">
                            {quiet.items.map((item, i) => (
                                <ShelfItem key={item.key} item={item} index={i} />
                            ))}
                        </ul>
                    </article>
                </div>
            </div>
        </section>
    );
}
