import { clamp, type Scope } from "@/shared/motion/scope";

type Point = [number, number];

/** Runs `step` with a clock that only counts while the picture is on screen. */
function whileOnScreen(el: Element, scope: Scope, step: (at: number, dt: number) => void) {
    let on = false;
    let at = 0;
    let last = 0;
    const tick = (now: number) => {
        if (!on) return;
        const dt = last ? Math.min(40, now - last) : 0;
        at += dt;
        last = now;
        step(at, dt);
        scope.frame(tick);
    };
    scope.visible(
        el,
        (visible) => {
            on = visible;
            last = 0;
            if (on) scope.frame(tick);
        },
        0.35,
    );
}

const ease = (k: number) => k * k * (3 - 2 * k);
const xy = (p: number[]) => p.map((n) => n.toFixed(1)).join(" ");

/** Where the elbow or knee sits between two ends, for a limb with two halves of
 *  length `half`. */
function joint([ax, ay]: Point, [bx, by]: Point, half: number, side: number): Point {
    const x = bx - ax;
    const y = by - ay;
    const reach = Math.hypot(x, y);
    const m = Math.min(reach, half * 2 - 0.01);
    const h = Math.sqrt(Math.max(0, half * half - (m * m) / 4));
    return [ax + ((x / reach) * m) / 2 + (y / reach) * h * side, ay + ((y / reach) * m) / 2 - (x / reach) * h * side];
}

/* The press: the bar's height at the shoulders and overhead, in ms and svg units. */
const LOW = 128;
const HIGH = 44;
const REP = 2200;
const REPS = 5;
const REST = 2800;

/** The bar's height and the bend of the knees at a moment of the set. */
function lifterAt(ms: number): [bar: number, bend: number] {
    if (ms >= REP * REPS) return [LOW, Math.sin(((ms - REP * REPS) / REST) * Math.PI * 4) * 0.9 + 0.9];
    const u = (ms % REP) / REP;
    let up = 0;
    let bend = 0;
    if (u < 0.14) bend = 9 * ease(u / 0.14);
    else if (u < 0.42) {
        up = 1 - (1 - (u - 0.14) / 0.28) ** 3;
        bend = 9 * (1 - ease(Math.min(1, (u - 0.14) / 0.1)));
    } else if (u < 0.58) up = 1;
    else if (u < 0.9) up = 1 - ease((u - 0.58) / 0.32);
    else bend = 4 * Math.sin(((u - 0.9) / 0.1) * Math.PI);
    return [LOW - (LOW - HIGH) * up + bend * (1 - up), bend];
}

/** The plates hang on a springy bar, so they lag behind it and settle. */
export function lift(card: HTMLElement, scope: Scope) {
    // Without motion the lifter stands as drawn, bar overhead.
    if (scope.calm) return;
    const part = (id: string) => card.querySelector<SVGElement>(`#${id}`)!;
    const limbs = [
        { side: -1, arm: part("arm-l"), leg: part("leg-l") },
        { side: 1, arm: part("arm-r"), leg: part("leg-r") },
    ];
    const torso = part("torso");
    const shaft = part("shaft");
    const plates = part("plates");

    const draw = (bar: number, bend: number, flex: number) => {
        for (const { side, arm, leg } of limbs) {
            const shoulder: Point = [300 + side * 19, 122 + bend];
            const hand: Point = [300 + side * 52, bar];
            const hip: Point = [300 + side * 8, 180 + bend];
            const foot: Point = [300 + side * 22, 249];
            arm.setAttribute("d", `M${xy(shoulder)}L${xy(joint(shoulder, hand, 42, -side))}L${xy(hand)}`);
            leg.setAttribute("d", `M${xy(hip)}L${xy(joint(hip, foot, 35.8, side))}L${xy(foot)}`);
        }
        torso.setAttribute("transform", `translate(0 ${bend.toFixed(1)})`);
        shaft.setAttribute("d", `M168 ${(bar + flex).toFixed(1)}Q300 ${(bar - flex).toFixed(1)} 432 ${(bar + flex).toFixed(1)}`);
        plates.setAttribute("transform", `translate(0 ${(bar - HIGH + flex * 0.6).toFixed(1)})`);
    };

    let weight = LOW;
    let velocity = 0;
    let was = LOW;
    draw(LOW, 0, 0);
    whileOnScreen(card.querySelector("svg")!, scope, (at, dt) => {
        const [bar, bend] = lifterAt(at % (REP * REPS + REST));
        if (dt) {
            const barVelocity = ((bar - was) / dt) * 1000;
            for (let i = 0; i < 4; i++) {
                velocity += (((bar - weight) * 420 - (velocity - barVelocity) * 7) * dt) / 4000;
                weight += (velocity * dt) / 4000;
            }
        }
        was = bar;
        draw(bar, bend, clamp(weight - bar, -7, 7));
    });
}

/* The climb: the ridge the hiker walks, as drawn, then the timings in ms. */
const RIDGE: Point[] = [
    [0, 208],
    [50, 196],
    [95, 204],
    [150, 168],
    [205, 178],
    [262, 132],
    [318, 146],
    [372, 94],
    [404, 102],
    [446, 52],
    [478, 50],
    [540, 94],
];
const TOP_X = 448;
const WALK = 8500;
const VIEW = 3500;
const FADE = 500;

export function climb(card: HTMLElement, scope: Scope) {
    if (scope.calm) return;
    const part = (id: string) => card.querySelector<SVGElement>(`#${id}`)!;
    const hiker = part("hiker");
    const legs = [part("hiker-leg-1"), part("hiker-leg-2")];
    const flag = part("flag");
    const sun = part("low-sun");

    const draw = (share: number, walking: boolean) => {
        const x = 4 + share * (TOP_X - 4);
        const i = Math.max(0, RIDGE.findIndex((p) => x <= p[0]) - 1);
        const [ax, ay] = RIDGE[i];
        const [bx, by] = RIDGE[i + 1];
        const y = ay + ((by - ay) * (x - ax)) / (bx - ax);
        const stride = walking ? Math.sin(x / 5.2) : 0;
        hiker.setAttribute("transform", `translate(${x.toFixed(1)} ${(y - Math.abs(stride) * 1.6).toFixed(1)})`);
        legs.forEach((leg, k) => leg.setAttribute("transform", `rotate(${((k ? -1 : 1) * stride * 26).toFixed(1)} 0 -16)`));
        sun.setAttribute("cy", (60 + share * 124).toFixed(1));
    };

    draw(0, false);
    flag.style.opacity = "0";
    const total = WALK + VIEW + FADE * 2;
    whileOnScreen(card.querySelector("svg")!, scope, (at) => {
        const ms = at % total;
        const v = clamp((ms - FADE) / WALK, 0, 1);
        draw(v * 0.6 + ease(v) * 0.4, v > 0 && v < 1);
        const fade = ms < FADE ? ms / FADE : ms > total - FADE ? (total - ms) / FADE : 1;
        hiker.style.opacity = sun.style.opacity = fade.toFixed(2);
        const raised = v >= 1 ? Math.min(1, (ms - FADE - WALK) / 300) : 0;
        flag.style.opacity = Math.min(raised, fade).toFixed(2);
    });
}
