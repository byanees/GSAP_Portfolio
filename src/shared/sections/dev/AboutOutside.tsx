import type { ReactNode } from "react";
import { ABOUT } from "@/data/pages/about";
import Eyebrow from "./Eyebrow";

const COPY = ABOUT.outside;
type InterestKey = (typeof COPY.interests)[number]["key"];
type QuietKey = (typeof COPY.quiet.items)[number]["key"];

/** The loaded end of an Olympic bar seen side on, one plate per training day, in
 *  the competition colors (25, 20, 15, 10 and 5 kg), largest against the collar. */
const PLATES = [
    { x: 64, width: 32, height: 190, color: "#d42a35" },
    { x: 98, width: 29, height: 190, color: "#1f62c9" },
    { x: 129, width: 26, height: 164, color: "#f2b81f" },
    { x: 157, width: 22, height: 134, color: "#23a05a" },
    { x: 181, width: 17, height: 104, color: "#eceae4" },
];
/** Height of the bar's center line in the drawing. */
const BAR_Y = 150;

/** One drawing per interest. All decorative: the card's text says it. */
const ART: Record<InterestKey, ReactNode> = {
    gym: (
        <svg className="hobby__art" viewBox="0 0 270 250" preserveAspectRatio="xMaxYMax meet" aria-hidden="true">
            <defs>
                <linearGradient id="gym-steel" x2="0" y2="1">
                    <stop offset="0" stopColor="#6f7377" />
                    <stop offset="0.3" stopColor="#f4f5f6" />
                    <stop offset="0.55" stopColor="#a4a9ad" />
                    <stop offset="1" stopColor="#3b3e41" />
                </linearGradient>
                <linearGradient id="gym-plate" x2="0" y2="1">
                    <stop offset="0" stopColor="#000" stopOpacity="0.45" />
                    <stop offset="0.28" stopColor="#fff" stopOpacity="0.28" />
                    <stop offset="0.5" stopColor="#fff" stopOpacity="0" />
                    <stop offset="1" stopColor="#000" stopOpacity="0.55" />
                </linearGradient>
                <pattern id="gym-knurl" width="5" height="5" patternUnits="userSpaceOnUse">
                    <path d="M0 5 5 0M0 0l5 5" stroke="#000" strokeOpacity="0.35" strokeWidth="0.9" />
                </pattern>
            </defs>
            {/* The shaft runs on past the drawing to the card's far edge. */}
            <rect x="-900" y={BAR_Y - 7} width="950" height="14" fill="url(#gym-steel)" />
            <rect x="-900" y={BAR_Y - 7} width="900" height="14" fill="url(#gym-knurl)" />
            <rect x="46" y={BAR_Y - 19} width="16" height="38" rx="3" fill="url(#gym-steel)" />
            <rect x="60" y={BAR_Y - 12} width="192" height="24" rx="3" fill="url(#gym-steel)" />
            {PLATES.map(({ x, width, height, color }) => (
                <g key={color} className="hobby__plate">
                    <rect x={x} y={BAR_Y - height / 2} width={width} height={height} rx="6" fill={color} />
                    <rect x={x} y={BAR_Y - height / 2} width={width} height={height} rx="6" fill="url(#gym-plate)" />
                </g>
            ))}
            {/* Spring collar */}
            <rect x="202" y={BAR_Y - 22} width="18" height="44" rx="5" fill="#2b2d2f" />
            <rect x="207" y={BAR_Y - 34} width="8" height="18" rx="3" fill="#00d4aa" />
        </svg>
    ),
    cricket: (
        <svg className="hobby__art" viewBox="0 0 200 200" aria-hidden="true">
            <circle cx="100" cy="100" r="98" fill="#7d1f17" />
            <g fill="none" stroke="#f3e3cf" strokeLinecap="round">
                <path d="M84 4c26 60 26 132 0 192M116 4c26 60 26 132 0 192" strokeWidth="2.5" opacity="0.55" />
                <path d="M100 2c26 62 26 134 0 196" strokeWidth="5" />
                <path d="M88 14c23 56 23 116 0 172M112 14c23 56 23 116 0 172" strokeWidth="7" strokeDasharray="1.5 9" />
            </g>
        </svg>
    ),
    fifa: (
        <svg className="hobby__art" viewBox="0 30 300 150" aria-hidden="true">
            <g fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="2.5">
                <path d="M0 2h298v176H0M298 38h-76v104h76M298 64h-34v52h34M222 70a28 28 0 0 0 0 40M0 46a44 44 0 0 1 0 88" />
            </g>
            <path d="M40 140C110 150 170 130 262 84" fill="none" stroke="#fff" strokeWidth="2.5" strokeDasharray="3 9" strokeLinecap="round" />
            <circle className="hobby__ball" cx="40" cy="140" r="9" fill="#fff" />
        </svg>
    ),
    trail: (
        <svg className="hobby__art" viewBox="0 0 420 130" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 130V96l52-26 40 18 62-54 46 34 58-60 62 52 44-22 56 38v54Z" fill="currentColor" opacity="0.08" />
            <path d="M0 130v-14l70-22 58 14 72-44 60 34 64-40 96 44v28Z" fill="currentColor" opacity="0.12" />
            <path
                className="hobby__trail"
                d="M0 96l52-26 40 18 62-54 46 34 58-60 62 52 44-22 56 38"
                fill="none"
                stroke="#d97757"
                strokeWidth="4"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
            />
        </svg>
    ),
};

/** Full class names, so the CSS purge can see them. */
const CARD_CLASS: Record<InterestKey, string> = {
    gym: "hobby hobby--gym",
    cricket: "hobby hobby--cricket",
    fifa: "hobby hobby--fifa",
    trail: "hobby hobby--trail",
};

/** Phosphor Icons, duotone (MIT, phosphoricons.com): the tinted fill, then the line. */
const QUIET_ICONS: Record<QuietKey, [fill: string, line: string]> = {
    photo: [
        "M208,64H176L160,40H96L80,64H48A16,16,0,0,0,32,80V192a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V80A16,16,0,0,0,208,64ZM128,168a36,36,0,1,1,36-36A36,36,0,0,1,128,168Z",
        "M208,56H180.28L166.65,35.56A8,8,0,0,0,160,32H96a8,8,0,0,0-6.65,3.56L75.71,56H48A24,24,0,0,0,24,80V192a24,24,0,0,0,24,24H208a24,24,0,0,0,24-24V80A24,24,0,0,0,208,56Zm8,136a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V80a8,8,0,0,1,8-8H80a8,8,0,0,0,6.66-3.56L100.28,48h55.43l13.63,20.44A8,8,0,0,0,176,72h32a8,8,0,0,1,8,8ZM128,88a44,44,0,1,0,44,44A44.05,44.05,0,0,0,128,88Zm0,72a28,28,0,1,1,28-28A28,28,0,0,1,128,160Z",
    ],
    book: [
        "M232,56V200H160a32,32,0,0,0-32,32V88a32,32,0,0,1,32-32Z",
        "M232,48H160a40,40,0,0,0-32,16A40,40,0,0,0,96,48H24a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8H96a24,24,0,0,1,24,24,8,8,0,0,0,16,0,24,24,0,0,1,24-24h72a8,8,0,0,0,8-8V56A8,8,0,0,0,232,48ZM96,192H32V64H96a24,24,0,0,1,24,24V200A39.81,39.81,0,0,0,96,192Zm128,0H160a39.81,39.81,0,0,0-24,8V88a24,24,0,0,1,24-24h64ZM160,88h40a8,8,0,0,1,0,16H160a8,8,0,0,1,0-16Zm48,40a8,8,0,0,1-8,8H160a8,8,0,0,1,0-16h40A8,8,0,0,1,208,128Zm0,32a8,8,0,0,1-8,8H160a8,8,0,0,1,0-16h40A8,8,0,0,1,208,160Z",
    ],
    music: [
        "M80,144v40a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V128H64A16,16,0,0,1,80,144Zm112-16a16,16,0,0,0-16,16v40a16,16,0,0,0,16,16h16a16,16,0,0,0,16-16V128Z",
        "M201.89,54.66A104.08,104.08,0,0,0,24,128v56a24,24,0,0,0,24,24H64a24,24,0,0,0,24-24V144a24,24,0,0,0-24-24H40.36A88,88,0,0,1,128,40h.67a87.71,87.71,0,0,1,87,80H192a24,24,0,0,0-24,24v40a24,24,0,0,0,24,24h16a24,24,0,0,0,24-24V128A103.41,103.41,0,0,0,201.89,54.66ZM64,136a8,8,0,0,1,8,8v40a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V136Zm152,48a8,8,0,0,1-8,8H192a8,8,0,0,1-8-8V144a8,8,0,0,1,8-8h24Z",
    ],
    film: [
        "M67.71,64.59l47.79,27.6L40.43,112,32.27,82a7.76,7.76,0,0,1,5.58-9.52ZM199.84,37.76a7.9,7.9,0,0,0-9.66-5.49L126.61,49.05,174.4,76.64,208,67.77Z",
        "M216,104H102.09L210,75.51a8,8,0,0,0,5.68-9.84l-8.16-30a15.93,15.93,0,0,0-19.42-11.13L35.81,64.74a15.75,15.75,0,0,0-9.7,7.4,15.51,15.51,0,0,0-1.55,12L32,111.56c0,.14,0,.29,0,.44v88a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V112A8,8,0,0,0,216,104ZM192.16,40l6,22.07-22.62,6L147.42,51.83Zm-66.69,17.6,28.12,16.24-36.94,9.75L88.53,67.37Zm-79.4,44.62-6-22.08,26.5-7L94.69,89.4ZM208,200H48V120H208v80Z",
    ],
};

/** Life away from work: a photo and a mosaic of small illustrated cards. */
export default function AboutOutside() {
    const { eyebrow, title, lead, photo, interests, quiet } = COPY;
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
                        sizes="(max-width: 991px) 100vw, 430px"
                        width={1120}
                        height={1400}
                        alt={photo.alt}
                        loading="lazy"
                        decoding="async"
                        data-reveal
                    />

                    {interests.map(({ key, name, detail }) => (
                        <article key={key} className={CARD_CLASS[key]} data-reveal>
                            <h3 className="hobby__name">{name}</h3>
                            <p className="hobby__detail">{detail}</p>
                            {ART[key]}
                        </article>
                    ))}

                    <article className="hobby hobby--quiet" data-reveal>
                        <h3 className="hobby__name">{quiet.name}</h3>
                        <ul className="hobby__quiet">
                            {quiet.items.map(({ key, label }) => (
                                <li key={key}>
                                    <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                                        <path d={QUIET_ICONS[key][0]} opacity="0.28" />
                                        <path d={QUIET_ICONS[key][1]} />
                                    </svg>
                                    {label}
                                </li>
                            ))}
                        </ul>
                    </article>
                </div>
            </div>
        </section>
    );
}
