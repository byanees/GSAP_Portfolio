import { type ReactNode, useRef, useState } from "react";
import { OUTSIDE as COPY } from "@/data/pages/site";
import { useMotion } from "@/shared/motion/scope";
import { climb, lift } from "./loopMotion";
import { playCricket } from "./playCricket";
import { takePenalties } from "./takePenalties";

const Words = ({ title, text }: { title: string; text: string }) => (
    <div className="tx">
        <h3>{title}</h3>
        <p>{text}</p>
    </div>
);

/** A lifter who presses by themselves: five reps, a rest, then again. */
function Gym() {
    const root = useRef<HTMLElement>(null);
    useMotion(root, lift);
    return (
        <article ref={root} className="gm g-gym">
            <Words {...COPY.gym} />
            <svg viewBox="90 0 420 280" preserveAspectRatio="xMidYMax meet" role="img" aria-label={COPY.gym.art}>
                <rect x="-1200" y="254" width="3000" height="60" fill="#1d1d1d" />
                <path id="shaft" d="M168 44Q300 44 432 44" fill="none" stroke="#b7b7b7" strokeWidth="6" strokeLinecap="round" />
                <g id="plates">
                    <rect x="189" y="2" width="14" height="84" rx="5" fill="#fefefe" />
                    <rect x="172" y="2" width="14" height="84" rx="5" fill="#fefefe" />
                    <rect x="155" y="7" width="14" height="74" rx="5" fill="#fefefe" />
                    <rect x="138" y="13" width="14" height="62" rx="5" fill="#00d4aa" />
                    <rect x="206" y="29" width="8" height="30" rx="3" fill="#b7b7b7" />
                    <rect x="397" y="2" width="14" height="84" rx="5" fill="#fefefe" />
                    <rect x="414" y="2" width="14" height="84" rx="5" fill="#fefefe" />
                    <rect x="431" y="7" width="14" height="74" rx="5" fill="#fefefe" />
                    <rect x="448" y="13" width="14" height="62" rx="5" fill="#00d4aa" />
                    <rect x="386" y="29" width="8" height="30" rx="3" fill="#b7b7b7" />
                </g>
                <g fill="none" stroke="#fefefe" strokeLinecap="round" strokeLinejoin="round">
                    <g strokeWidth="14">
                        <path id="leg-l" d="M292 180L278.6 213.2L278 249" />
                        <path id="leg-r" d="M308 180L321.4 213.2L322 249" />
                    </g>
                    <g id="torso">
                        <path d="M279 121H321L312 178H288Z" fill="#fefefe" strokeWidth="12" />
                        <circle cx="300" cy="92" r="15" fill="#fefefe" stroke="none" />
                    </g>
                </g>
                <g fill="none" stroke="#fefefe" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round">
                    <path id="arm-l" d="M281 122L264 83.6L248 44" />
                    <path id="arm-r" d="M319 122L336 83.6L352 44" />
                </g>
            </svg>
        </article>
    );
}

/** One over. Timing decides the runs. */
function Cricket() {
    const root = useRef<HTMLElement>(null);
    useMotion(root, playCricket);
    return (
        <article ref={root} className="gm g-cri">
            <Words {...COPY.cricket} />
            <svg viewBox="0 0 500 240" role="img" aria-label={COPY.cricket.art}>
                <path d="M0 222H500" stroke="#0f0f0f" strokeWidth="3" />
                <g id="stumps" fill="#0f0f0f">
                    <rect x="38" y="128" width="7" height="94" rx="2" />
                    <rect x="54" y="128" width="7" height="94" rx="2" />
                    <rect x="70" y="128" width="7" height="94" rx="2" />
                    <rect id="bail" x="38" y="121" width="39" height="5" rx="2.5" />
                </g>
                <g id="bat" transform="rotate(18 128 96)">
                    <rect x="124" y="70" width="9" height="46" rx="4" fill="#00d4aa" />
                    <path d="M117 114h23v84q0 12-11.5 12t-11.5-12z" fill="#0f0f0f" />
                </g>
                <circle id="ball" cx="452" cy="92" r="13" fill="#00d4aa" stroke="#0f0f0f" strokeWidth="3" />
                <path id="seam" d="M446 82q9 10 2 21" fill="none" stroke="#0f0f0f" strokeWidth="2" />
            </svg>
            <div className="ctl">
                <button type="button" className="go">
                    Bowl
                </button>
                <ol id="over" aria-label="This over">
                    {[1, 2, 3, 4, 5, 6].map((ball) => (
                        <li key={ball} />
                    ))}
                </ol>
                <p role="status">{COPY.cricket.hint}</p>
            </div>
        </article>
    );
}

const AIMS = ["top left", "top middle", "top right", "low left", "low middle", "low right"];

function Fifa() {
    const root = useRef<HTMLElement>(null);
    useMotion(root, takePenalties);
    return (
        <article ref={root} className="gm g-fif">
            <Words {...COPY.fifa} />
            <div className="goal">
                <svg viewBox="0 0 500 260" aria-hidden="true">
                    <path
                        d="M79 24V186M98 24V186M117 24V186M136 24V186M155 24V186M174 24V186M193 24V186M212 24V186M231 24V186M250 24V186M269 24V186M288 24V186M307 24V186M326 24V186M345 24V186M364 24V186M383 24V186M402 24V186M421 24V186M60 42H440M60 60H440M60 78H440M60 96H440M60 114H440M60 132H440M60 150H440M60 168H440"
                        stroke="rgba(15,15,15,.28)"
                        strokeWidth="1.5"
                    />
                    <path d="M56 190V20H444V190" fill="none" stroke="#fefefe" strokeWidth="9" strokeLinejoin="round" />
                    <path d="M0 190H500" stroke="#0f0f0f" strokeWidth="3" />
                    <g id="keeper">
                        <circle cx="250" cy="98" r="15" fill="#0f0f0f" />
                        <path
                            d="M250 122L204 96M250 122L296 96M250 116V158M250 156L234 188M250 156L266 188"
                            stroke="#0f0f0f"
                            strokeWidth="15"
                            strokeLinecap="round"
                            fill="none"
                        />
                    </g>
                    <g id="football">
                        <circle cx="250" cy="232" r="19" fill="#fefefe" stroke="#0f0f0f" strokeWidth="3" />
                        <path d="m250 223 9 6-3 11h-12l-3-11z" fill="#0f0f0f" />
                    </g>
                </svg>
                <div className="aim">
                    {AIMS.map((aim) => (
                        <button key={aim} type="button" aria-label={`Shoot ${aim}`} />
                    ))}
                </div>
            </div>
            <div className="ctl">
                <p role="status">{COPY.fifa.hint}</p>
            </div>
        </article>
    );
}

/** The climb, on its own: up the ridge as the sun goes down, a rest at the flag. */
function Hike() {
    const root = useRef<HTMLElement>(null);
    useMotion(root, climb);
    return (
        <article ref={root} className="gm g-run">
            <Words {...COPY.run} />
            <svg viewBox="0 0 540 260" preserveAspectRatio="xMidYMax slice" role="img" aria-label={COPY.run.art}>
                <circle id="low-sun" cx="90" cy="184" r="26" fill="#00d4aa" />
                <path d="M0 176L80 120L150 160L250 84L330 140L430 70L540 120V260H0Z" fill="#cdcccc" />
                <path d="M0 208L50 196L95 204L150 168L205 178L262 132L318 146L372 94L404 102L446 52L478 50L540 94V260H0Z" fill="#0f0f0f" />
                <path id="flag" d="M476 52V6l32 11-32 11" fill="#00d4aa" stroke="#0f0f0f" strokeWidth="3" strokeLinejoin="round" />
                <g id="hiker" transform="translate(448 52)">
                    <g fill="none" stroke="#0f0f0f" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
                        <path id="hiker-leg-1" d="M0 -16L-1 -8L-3 0" />
                        <path id="hiker-leg-2" d="M0 -16L3 -8L2 0" />
                        <path d="M0 -28L0 -16" />
                        <path d="M0 -26L-10 -23L-9 -14" />
                        <path d="M0 -25L12 -18V0" strokeWidth="4" />
                    </g>
                    <circle cx="0" cy="-37" r="7" fill="#0f0f0f" />
                </g>
            </svg>
        </article>
    );
}

function Tile({ kind, label, photo, children }: { kind: string; label: string; photo?: string; children: ReactNode }) {
    const [on, setOn] = useState(false);
    return (
        <button type="button" className={`qt ${kind}`} aria-pressed={on} onClick={() => setOn((v) => !v)}>
            {children}
            {photo ? <img src={photo} alt="" loading="lazy" /> : null}
            <b>{label}</b>
        </button>
    );
}

function QuietHours() {
    const copy = COPY.quiet;
    return (
        <div className="gm g-q">
            <h3>{copy.title}</h3>
            <Tile kind="q-pho" label={copy.photography} photo="/assets/imgs/me/rooftop-camera.webp">
                <svg viewBox="0 0 150 110" aria-hidden="true">
                    <rect x="22" y="32" width="106" height="66" rx="9" fill="#0f0f0f" />
                    <rect x="54" y="19" width="40" height="18" rx="5" fill="#0f0f0f" />
                    <circle cx="75" cy="65" r="24" fill="#fefefe" />
                    <circle cx="75" cy="65" r="16" fill="#00d4aa" />
                    <circle className="fl" cx="113" cy="45" r="5" fill="#fefefe" />
                </svg>
            </Tile>
            <Tile kind="q-boo" label={copy.books}>
                <svg viewBox="0 0 150 110" aria-hidden="true">
                    <rect x="22" y="20" width="22" height="82" rx="3" fill="#0f0f0f" />
                    <rect className="pull" x="48" y="12" width="17" height="90" rx="3" fill="#00d4aa" />
                    <rect x="69" y="26" width="24" height="76" rx="3" fill="#0f0f0f" />
                    <path d="m98 30 18-6 22 72-18 6z" fill="#0f0f0f" />
                </svg>
            </Tile>
            <Tile kind="q-mus" label={copy.music}>
                <svg viewBox="0 0 150 110" aria-hidden="true">
                    <g className="disc">
                        <circle cx="66" cy="57" r="46" fill="#0f0f0f" />
                        <path d="M66 22a35 35 0 0 1 35 35M66 92a35 35 0 0 1-35-35" fill="none" stroke="#585959" strokeWidth="2" />
                        <circle cx="66" cy="57" r="16" fill="#00d4aa" />
                        <circle cx="72" cy="51" r="3" fill="#0f0f0f" />
                        <circle cx="66" cy="57" r="3" fill="#fefefe" />
                    </g>
                    <path
                        className="tone"
                        d="M130 14V60L104 78"
                        fill="none"
                        stroke="#0f0f0f"
                        strokeWidth="5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            </Tile>
            <Tile kind="q-fil" label={copy.films}>
                <svg viewBox="0 0 150 110" aria-hidden="true">
                    <rect x="22" y="44" width="106" height="58" rx="6" fill="#0f0f0f" />
                    <rect x="38" y="64" width="50" height="8" rx="4" fill="#00d4aa" />
                    <g className="clap">
                        <rect x="22" y="26" width="106" height="16" rx="4" fill="#0f0f0f" />
                        <path d="M36 26h14l-9 16H27zM66 26h14l-9 16H57zM96 26h14l-9 16H87z" fill="#fefefe" />
                    </g>
                </svg>
            </Tile>
        </div>
    );
}

export default function OutsideWork() {
    return (
        <section className="sec" id="outside">
            <h2 className="h2">{COPY.title}</h2>
            <p className="sub">{COPY.lead}</p>
            <div className="games">
                <Gym />
                <Cricket />
                <Fifa />
                <Hike />
                <QuietHours />
            </div>
        </section>
    );
}
