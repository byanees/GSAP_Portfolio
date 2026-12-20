import { memo, type Ref } from "react";
import { frame, restScene } from "./fifaTimeline";

const SKIN = "#e2a77d";
const SKIN_FAR = "#bd8159";
const SHIRT = "#00d6ad";
const HAIR = "#2b1a12";
const WHITE = "#fefefe";
const KEEPER = "#ffd23f";
const SHADOW = "#060b45";

const rest = frame(restScene());
type Part = keyof typeof rest;
/** A moving part, drawn in its resting position. */
const at = (part: Part) => ({ "data-part": part, ...rest[part] });

/** The same crowd on every render: a small seeded generator, not Math.random. */
const CROWD = (() => {
    const colors = ["#3c50d8", "#5266ea", "#00b894", "#2d3fc2", "#8c9bff"];
    let seed = 7;
    const next = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    return [0, 1, 2].map((row) =>
        Array.from({ length: 62 }, (_, i) => ({
            cx: Number((-90 + i * 9 + (row % 2) * 4.5 + next() * 2).toFixed(1)),
            cy: 103 + row * 8,
            fill: colors[Math.floor(next() * colors.length)],
        })),
    );
})();

const CONFETTI = Array.from({ length: 34 }, (_, i) => [SHIRT, KEEPER, "#ff7a70", WHITE][i % 4]);
const LETTERS: [letter: string, x: number][] = [["G", 22], ["o", 57], ["a", 84], ["l", 109], ["!", 121]];

type Side = "near" | "far";

function Leg({ side, skin, sock }: { side: Side; skin: string; sock: string }) {
    return (
        <g {...at(`${side}Thigh`)}>
            <path d="M0 0V19" stroke={skin} strokeWidth="9" />
            <g {...at(`${side}Shin`)}>
                <path d="M0 19V36" stroke={skin} strokeWidth="7.5" />
                <path d="M0 25V35" stroke={sock} strokeWidth="8" />
                <path d="M0 39H8" stroke="#ff5a4e" strokeWidth="6" />
            </g>
        </g>
    );
}

function Arm({ side, skin, sleeve }: { side: Side; skin: string; sleeve: string }) {
    return (
        <g {...at(`${side}Arm`)}>
            <path d="M0-27V-14" stroke={skin} strokeWidth="6" />
            <path {...at(`${side}Fore`)} d="M0-14V-3" stroke={skin} strokeWidth="5.5" />
            <path d="M0-27V-20" stroke={sleeve} strokeWidth="8" />
        </g>
    );
}

/** A shoulder button, or the circle button when `label` is left out. */
function Key({ part, x, label }: { part: string; x: number; label?: string }) {
    const shape = label ? { x: -17, y: -12, width: 34, height: 24, rx: 7 } : { x: -13, y: -13, width: 26, height: 26, rx: 13 };
    return (
        <g data-part={part} transform={`translate(${x} 213)`}>
            <rect className="fifa-key__ring" {...shape} fill="none" stroke="#fff" strokeWidth="2" opacity="0" />
            <g className="fifa-key__cap">
                <rect {...shape} fill="#0a1266" />
                {label ? (
                    <text y="5" textAnchor="middle" fontSize="14" fontWeight="700">
                        {label}
                    </text>
                ) : (
                    <circle r="6" fill="none" stroke="#ff7a70" strokeWidth="3" />
                )}
            </g>
        </g>
    );
}

/** Drawn at rest; createFifaTimeline moves the parts. Memoized so that React
 *  never resets an attribute the timeline is animating. */
export default memo(function FifaScene({ svgRef }: { svgRef: Ref<SVGSVGElement> }) {
    return (
        <svg ref={svgRef} className="hobby__art" viewBox="0 0 340 232" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
            <g {...at("camera")}>
                {/* Stand, boards, pitch. All run well past the card's edges. */}
                <path d="M-600 98H1000V134H-600Z" fill="#14229c" />
                {CROWD.map((row, i) => (
                    <g key={i} data-part="fans">
                        {row.map((fan) => (
                            <circle key={fan.cx} {...fan} r="3.2" />
                        ))}
                    </g>
                ))}
                <path d="M-600 124H1000V133H-600Z" fill="#0b1470" />
                <path d="M-600 132H1000V420H-600Z" fill="#1c3fe0" />
                <path d="M-600 132H1000V146H-600ZM-600 164H1000V188H-600ZM-600 214H1000V250H-600Z" fill="#1936cb" />
                <path d="M150 132 104 172H1000" fill="none" stroke="#fff" strokeWidth="2.5" opacity="0.55" />

                {/* Goal */}
                <path d="M188 52H324V132H188Z" fill="#0b1470" opacity="0.75" />
                <path {...at("net")} fill="none" stroke="#fff" opacity="0.6" />
                <path d="M186 133V50H326V133" fill="none" stroke={WHITE} strokeWidth="5" strokeLinejoin="round" />

                {/* Goalkeeper, drawn around the hips */}
                <ellipse ry="3" cy="133" fill={SHADOW} opacity="0.45" {...at("keeperShadow")} />
                <g {...at("keeper")} fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <g {...at("keeperLeftLeg")}>
                        <path d="M-4 0V17" stroke={KEEPER} strokeWidth="6" />
                        <path d="M-5 19h-3" stroke={WHITE} strokeWidth="4.5" />
                    </g>
                    <g {...at("keeperRightLeg")}>
                        <path d="M4 0V17" stroke={KEEPER} strokeWidth="6" />
                        <path d="M5 19h3" stroke={WHITE} strokeWidth="4.5" />
                    </g>
                    <path d="M-6-4H6L5 3H-5Z" fill="#141414" stroke="#141414" strokeWidth="4" />
                    <path d="M-7-21H7L6-6H-6Z" fill={KEEPER} stroke={KEEPER} strokeWidth="5" />
                    <g {...at("keeperLeftArm")}>
                        <path d="M-8-21V-7" stroke={KEEPER} strokeWidth="6" />
                        <circle cx="-8" cy="-2" r="4.5" fill={WHITE} />
                    </g>
                    <g {...at("keeperRightArm")}>
                        <path d="M8-21V-7" stroke={KEEPER} strokeWidth="6" />
                        <circle cx="8" cy="-2" r="4.5" fill={WHITE} />
                    </g>
                    <circle cy="-33" r="7" fill={SKIN} />
                    <path d="M-7-33a7 7 0 0 1 14 0q-7-4-14 0Z" fill={HAIR} />
                </g>

                {/* Striker, also around the hips: far limbs, body, near limbs */}
                <ellipse cy="191" rx="17" ry="4" fill={SHADOW} {...at("strikerShadow")} />
                <g {...at("striker")} fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <Leg side="far" skin={SKIN_FAR} sock="#c9d2ff" />
                    <g {...at("torsoBack")}>
                        <Arm side="far" skin={SKIN_FAR} sleeve="#00a887" />
                    </g>
                    <Leg side="near" skin={SKIN} sock={WHITE} />
                    <path d="M-5-3H6L8 8H-6Z" fill={WHITE} stroke={WHITE} strokeWidth="5" />
                    <g {...at("torso")}>
                        <path d="M-5-27Q1-31 7-27L6-6H-5Z" fill={SHIRT} stroke={SHIRT} strokeWidth="6" />
                        <path d="M1-33V-30" stroke={SKIN} strokeWidth="6" />
                        <circle cx="3" cy="-42" r="9" fill={SKIN} />
                        <path d="M-6-41Q-9-54 4-54 13-54 12-46 3-48-1-44-2-39-6-41Z" fill={HAIR} />
                        <Arm side="near" skin={SKIN} sleeve="#00b894" />
                    </g>
                </g>

                <path data-part="trail" fill="#fff" opacity="0.35" />
                <ellipse ry="2.5" fill={SHADOW} {...at("ballShadow")} />
                <g {...at("ball")}>
                    <circle r="8" fill={WHITE} />
                    <path
                        {...at("ballSpin")}
                        fill="#141414"
                        d="m0-3.5 3.3 2.4-1.3 3.9h-4L-3.3-1.1ZM0-8 2.2-6.6 0-5-2.2-6.6ZM7.6-2.5 7.2 0 5.1-1 5.6-3.6ZM4.7 6.5 2.5 7.2 2.6 4.8 5 4.2ZM-4.7 6.5-5 4.2-2.6 4.8-2.5 7.2ZM-7.6-2.5-5.6-3.6-5.1-1-7.2 0Z"
                    />
                </g>
                <g data-part="confetti">
                    {CONFETTI.map((color, i) => (
                        <rect key={i} width="5" height="3.5" rx="1" fill={color} opacity="0" />
                    ))}
                </g>
            </g>

            <g fontSize="46" fontWeight="800" fill={WHITE}>
                {LETTERS.map(([letter, x]) => (
                    <text key={letter} data-part="letter" x={x} y="46" opacity="0">
                        {letter}
                    </text>
                ))}
            </g>

            {/* The controls, over the picture as in the game */}
            <path d="M-600 197H1000V420H-600Z" fill="#0f1c9c" />
            <g fontSize="16" fontWeight="600" fill={WHITE}>
                <Key part="keySprint" x={37} label="R2" />
                <text x="61" y="218.5">
                    Sprint
                </text>
                <Key part="keyCurl" x={149} label="R1" />
                <text x="171" y="218.5">
                    +
                </text>
                <Key part="keyShoot" x={198} />
                <text x="218" y="218.5">
                    Finesse shot
                </text>
            </g>
        </svg>
    );
});
