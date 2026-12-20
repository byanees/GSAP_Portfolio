/**
 * The FIFA card's scene: a solo run and a curled finish past the goalkeeper.
 *
 * Everything that moves is a plain number in `Scene`. `frame` turns those into
 * SVG attributes, so the same function draws the prerendered still and every
 * animated frame, and the timeline only has to tween numbers.
 */

type Gsap = (typeof import("gsap"))["gsap"];
type Attrs = Record<string, string | number>;

const RAD = Math.PI / 180;
/** Where the striker's boots meet the grass. */
const GROUND = 190;

/** Joint offsets are added to the run cycle. Negative angles swing a limb forwards. */
export const restScene = () => ({
    striker: { x: 48, dir: 1, run: 0, stride: 0, air: 0, lean: 0, nearThigh: 0, nearShin: 0, farThigh: 0, farShin: 0, nearArm: 0, nearFore: 0, farArm: 0, farFore: 0 },
    keeper: { x: 256, y: 113, turn: 0, squash: 1, leftLeg: 10, rightLeg: 10, leftArm: 38, rightArm: 38 },
    ball: { x: 73, y: 184, ground: 191, scale: 1, spin: 0, opacity: 1, struck: 0, inNet: 0 },
    camera: { x: 170, y: 150, zoom: 1, shakeX: 0, shakeY: 0 },
    /** The dent the ball makes: where, and how deep. */
    net: { x: 308, y: 70, dent: 0 },
});
type Scene = ReturnType<typeof restScene>;

/** A template whose numbers are rounded, so every browser writes the same string. */
const t = (strings: TemplateStringsArray, ...values: number[]) =>
    String.raw({ raw: strings }, ...values.map((value) => Math.round(value * 100) / 100));

const footDrop = (thigh: number, shin: number) => 19 * Math.cos(thigh * RAD) + 23 * Math.cos((thigh + shin) * RAD);

const NET_X = Array.from({ length: 11 }, (_, i) => 188 + i * 13.6);
const NET_Y = Array.from({ length: 7 }, (_, i) => 52 + i * 13.3);

function netPath({ x: cx, y: cy, dent }: Scene["net"]) {
    const point = (x: number, y: number) => {
        const onFrame = x < 190 || x > 322 || y < 54;
        const pull = onFrame ? 0 : dent * Math.exp(-((x - cx) ** 2 + (y - cy) ** 2) / 1500);
        return t`${x + pull * 13} ${y - pull * 11}`;
    };
    const columns = NET_X.map((x) => `M${NET_Y.map((y) => point(x, y)).join("L")}`);
    const rows = NET_Y.map((y) => `M${NET_X.map((x) => point(x, y)).join("L")}`);
    return columns.concat(rows).join("");
}

/** Attributes for every moving part, keyed by its `data-part`. */
export function frame({ striker: s, keeper: k, ball: b, camera: c, net }: Scene) {
    const thigh = (phase: number) => -38 * Math.sin(phase) * s.run;
    const shin = (phase: number) => (14 + 62 * Math.max(0, Math.cos(phase))) * s.run;
    const nearThigh = -5 + thigh(s.stride) + s.nearThigh;
    const nearShin = 6 + shin(s.stride) + s.nearShin;
    const farThigh = 7 + thigh(s.stride + Math.PI) + s.farThigh;
    const farShin = 8 + shin(s.stride + Math.PI) + s.farShin;
    // The lower foot always touches the grass, unless the striker is off it.
    const lift = s.air + s.run * 3 * Math.abs(Math.sin(s.stride));
    const hipY = GROUND + 1 - Math.max(footDrop(nearThigh, nearShin), footDrop(farThigh, farShin)) - lift;
    const swing = 40 * Math.sin(s.stride) * s.run;
    const elbow = -22 - 62 * s.run;
    const torso = t`rotate(${s.lean + 10 * s.run})`;

    return {
        camera: { transform: t`translate(${170 + c.shakeX} ${150 + c.shakeY}) scale(${c.zoom}) translate(${-c.x} ${-c.y})` },
        net: { d: netPath(net) },

        striker: { transform: t`translate(${s.x} ${hipY}) scale(${s.dir} 1)` },
        strikerShadow: { cx: s.x, opacity: 0.4 / (1 + lift / 14) },
        torsoBack: { transform: torso },
        torso: { transform: torso },
        nearThigh: { transform: t`rotate(${nearThigh})` },
        nearShin: { transform: t`rotate(${nearShin} 0 19)` },
        farThigh: { transform: t`rotate(${farThigh})` },
        farShin: { transform: t`rotate(${farShin} 0 19)` },
        nearArm: { transform: t`rotate(${8 + swing + s.nearArm} 0 -27)` },
        nearFore: { transform: t`rotate(${elbow + s.nearFore} 0 -14)` },
        farArm: { transform: t`rotate(${-8 - swing + s.farArm} 0 -27)` },
        farFore: { transform: t`rotate(${elbow + s.farFore} 0 -14)` },

        keeper: { transform: t`translate(${k.x} ${k.y}) rotate(${k.turn}) scale(1 ${k.squash})` },
        keeperShadow: { cx: k.x + k.turn * 0.16, rx: 17 + Math.abs(k.turn) * 0.12 },
        keeperLeftLeg: { transform: t`rotate(${k.leftLeg} -4 0)` },
        keeperRightLeg: { transform: t`rotate(${-k.rightLeg} 4 0)` },
        keeperLeftArm: { transform: t`rotate(${k.leftArm} -8 -21)` },
        keeperRightArm: { transform: t`rotate(${-k.rightArm} 8 -21)` },

        ball: { transform: t`translate(${b.x} ${b.y}) scale(${b.scale})`, opacity: b.opacity },
        ballSpin: { transform: t`rotate(${b.spin})` },
        ballShadow: { cx: b.x, cy: b.ground, rx: 8 * b.scale, opacity: (b.opacity * 0.4) / (1 + Math.max(0, b.ground - b.y - 8) / 26) },
    } satisfies Record<string, Attrs>;
}

type Point = [x: number, y: number, scale: number];

/** A ribbon behind the struck ball, widest where the ball was last. */
function ribbon(past: Point[]) {
    if (past.length < 3) return "";
    const left: string[] = [];
    const right: string[] = [];
    past.forEach(([x, y, scale], i) => {
        const [x1, y1] = past[Math.max(i - 1, 0)];
        const [x2, y2] = past[Math.min(i + 1, past.length - 1)];
        const length = Math.hypot(x2 - x1, y2 - y1) || 1;
        const half = (6.5 * scale * i) / past.length;
        const nx = (-(y2 - y1) / length) * half;
        const ny = ((x2 - x1) / length) * half;
        left.push(t`${x + nx} ${y + ny}`);
        right.unshift(t`${x - nx} ${y - ny}`);
    });
    return `M${left.concat(right).join("L")}Z`;
}

/** Builds the paused timeline for a rendered scene. */
export function createFifaTimeline(gsap: Gsap, svg: SVGSVGElement) {
    const part = (name: string) => svg.querySelector<SVGGElement>(`[data-part="${name}"]`)!;
    const all = (name: string) => Array.from(svg.querySelectorAll<SVGElement>(`[data-part="${name}"]`));

    const scene = restScene();
    const { striker, keeper, ball, camera, net } = scene;
    const parts = new Map(Object.keys(frame(scene)).map((name) => [name, part(name)]));
    const ballEl = part("ball");
    const behindKeeper = part("keeperShadow");
    const inFront = part("confetti");
    const trail = part("trail");
    let past: Point[] = [];

    const draw = () => {
        for (const [name, attrs] of Object.entries(frame(scene))) {
            const el = parts.get(name)!;
            for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, String(value));
        }
        // Over the line, the ball is behind the goalkeeper.
        const next = ball.inNet ? behindKeeper : inFront;
        if (ballEl.nextElementSibling !== next) next.before(ballEl);
        if (ball.struck) past = [...past, [ball.x, ball.y, ball.scale] as Point].slice(-11);
        else past = past.slice(1);
        trail.setAttribute("d", ribbon(past));
    };

    const settle = () => {
        const rest = restScene();
        (Object.keys(rest) as (keyof Scene)[]).forEach((key) => Object.assign(scene[key], rest[key]));
        past = [];
        draw();
    };

    const tl = gsap.timeline({ paused: true, onUpdate: draw, onComplete: settle });
    const press = (name: string, at: number) => {
        const key = part(name);
        const cap = key.querySelector(".fifa-key__cap");
        const ring = key.querySelector(".fifa-key__ring");
        tl.to(cap, { scale: 0.8, svgOrigin: "0 0", duration: 0.08, ease: "power2.out" }, at)
            .to(cap, { scale: 1, duration: 0.35, ease: "back.out(3)" }, at + 0.1)
            .fromTo(ring, { scale: 1, opacity: 0.9, svgOrigin: "0 0" }, { scale: 1.8, opacity: 0, duration: 0.5, ease: "power2.out", immediateRender: false }, at);
    };

    // Sprint: three touches, the striker always a stride behind the ball.
    press("keySprint", 0.1);
    tl.to(camera, { x: 112, y: 160, zoom: 1.4, duration: 0.55, ease: "power2.inOut" }, 0)
        .to(striker, { run: 1, duration: 0.22, ease: "power1.in" }, 0.15)
        .to(striker, { stride: Math.PI * 5, duration: 1.12, ease: "none" }, 0.15)
        .to(striker, { x: 146, duration: 1.1, ease: "power1.inOut" }, 0.17)
        .to(ball, { x: 116, spin: 330, duration: 0.42, ease: "power2.out" }, 0.3)
        .to(ball, { x: 150, spin: 620, duration: 0.36, ease: "power2.out" }, 0.72)
        .to(ball, { x: 178, y: 183, ground: 190, spin: 860, duration: 0.4, ease: "power2.out" }, 1.08)
        .to(camera, { x: 168, y: 161, zoom: 1.36, duration: 0.75, ease: "power1.inOut" }, 0.55)
        .to(keeper, { x: 249, squash: 0.94, leftArm: 52, rightArm: 52, duration: 0.3, ease: "sine.inOut" }, 0.5)
        .to(keeper, { x: 260, duration: 0.3, ease: "sine.inOut" }, 0.8)
        .to(keeper, { x: 254, duration: 0.25, ease: "sine.inOut" }, 1.1);

    // Finesse shot: plant, wind up, hold a beat, strike.
    tl.to(striker, { run: 0, duration: 0.14 }, 1.27).to(striker, { stride: Math.PI * 6, duration: 0.1 }, 1.3);
    press("keyCurl", 1.3);
    press("keyShoot", 1.34);
    tl.to(striker, { x: 154, nearThigh: 52, nearShin: 74, farThigh: -10, farShin: 12, lean: -13, nearArm: -58, farArm: 74, nearFore: 20, duration: 0.26, ease: "power2.out" }, 1.28)
        .to(camera, { y: 162, zoom: 1.46, duration: 0.3, ease: "sine.out" }, 1.32)
        .to(striker, { nearThigh: 54, nearShin: 80, duration: 0.12, ease: "none" }, 1.54)
        .to(striker, { nearThigh: -74, nearShin: 2, lean: 17, nearArm: 52, farArm: -64, duration: 0.15, ease: "power3.in" }, 1.66)
        .to(striker, { nearThigh: -92, air: 5, duration: 0.18, ease: "power2.out" }, 1.81)
        .to(striker, { air: 0, duration: 0.14, ease: "power2.in" }, 1.99)
        .to(striker, { nearThigh: 0, nearShin: 0, farThigh: 0, farShin: 0, lean: 4, nearArm: 0, farArm: 0, nearFore: 0, duration: 0.36, ease: "power2.inOut" }, 2.13);

    const flight = { at: 0 };
    tl.set(ball, { struck: 1 }, 1.76)
        .fromTo(
            flight,
            { at: 0 },
            {
                at: 1,
                duration: 0.56,
                ease: "power1.out",
                immediateRender: false,
                onUpdate() {
                    const { at } = flight;
                    const left = 1 - at;
                    ball.x = left * left * 178 + 2 * left * at * 276 + at * at * 309;
                    ball.y = left * left * 183 + 2 * left * at * 44 + at * at * 70;
                    ball.ground = 190 - 57 * at;
                    ball.scale = 1 - 0.42 * at;
                    ball.spin = 860 + 1100 * at;
                },
            },
            1.78,
        )
        .set(ball, { inNet: 1 }, 2.18)
        .to(camera, { x: 236, y: 118, zoom: 1.34, duration: 0.52, ease: "power2.out" }, 1.8);

    // The goalkeeper goes full stretch, and lands short.
    tl.to(keeper, { squash: 0.8, leftLeg: 24, rightLeg: 24, duration: 0.16, ease: "power2.out" }, 1.7)
        .to(keeper, { squash: 1.04, x: 262, y: 99, turn: 56, leftLeg: -6, rightLeg: 22, leftArm: 172, rightArm: 196, duration: 0.36, ease: "power2.out" }, 1.88)
        .to(keeper, { x: 262, y: 124, turn: 88, squash: 1, leftLeg: 4, rightLeg: 26, duration: 0.3, ease: "power2.in" }, 2.26)
        .to(keeper, { x: 264, y: 122, duration: 0.07, ease: "power2.out" }, 2.56)
        .to(keeper, { y: 124, rightArm: 150, duration: 0.1, ease: "power2.in" }, 2.63);

    // Goal: the net, a knock to the camera, the lettering, the crowd, confetti.
    const letters = all("letter");
    tl.to(net, { dent: 1.5, duration: 0.1, ease: "power2.out" }, 2.32)
        .to(net, { dent: 0, duration: 1.3, ease: "elastic.out(1.1, 0.22)" }, 2.42)
        .to(camera, { keyframes: { shakeX: [0, -4, 3, -2, 1, 0], shakeY: [0, 3, -3, 2, -1, 0] }, duration: 0.36, ease: "none" }, 2.33)
        .set(ball, { struck: 0 }, 2.36)
        .to(ball, { x: 315, y: 127, ground: 133, duration: 0.44, ease: "bounce.out" }, 2.46)
        .fromTo(letters, { opacity: 0, y: 26, scale: 0.3, rotation: -14 }, { opacity: 1, y: 0, scale: 1, rotation: 0, duration: 0.5, stagger: 0.055, ease: "back.out(2.6)", immediateRender: false }, 2.4)
        .to(all("fans"), { keyframes: { y: [0, -5, 0, -5, 0, -4, 0] }, duration: 1.5, stagger: 0.07, ease: "sine.inOut" }, 2.38);

    const { random } = gsap.utils;
    part("confetti")
        .querySelectorAll("rect")
        .forEach((bit) => {
            const x = random(200, 312);
            const y = random(44, 58);
            tl.fromTo(bit, { x, opacity: 1, rotation: 0 }, { x: x + random(-45, 45), rotation: random(-450, 450), duration: 1.7, ease: "power1.out", immediateRender: false }, 2.38)
                .fromTo(bit, { y }, { y: y - random(16, 42), duration: 0.35, ease: "power2.out", immediateRender: false }, 2.38)
                .to(bit, { y: random(150, 190), duration: 1.35, ease: "sine.in" }, 2.73)
                .to(bit, { opacity: 0, duration: 0.3 }, 3.75);
        });

    // A jump with a fist up, then both walk back to their marks.
    tl.to(camera, { x: 170, y: 150, zoom: 1, duration: 0.9, ease: "power2.inOut" }, 2.75)
        .to(striker, { nearThigh: -26, nearShin: 44, farThigh: -20, farShin: 38, duration: 0.14, ease: "power2.out" }, 2.8)
        .to(striker, { nearThigh: -58, nearShin: 88, farThigh: 20, farShin: 34, air: 30, nearArm: -138, nearFore: -14, farArm: 46, lean: -8, duration: 0.28, ease: "power2.out" }, 2.94)
        .to(striker, { nearThigh: -24, nearShin: 42, farThigh: -16, farShin: 34, air: 0, duration: 0.26, ease: "power2.in" }, 3.22)
        .to(striker, { nearThigh: 0, nearShin: 0, farThigh: 0, farShin: 0, lean: 0, farArm: 0, duration: 0.3, ease: "power2.out" }, 3.5)
        .to(striker, { nearArm: 0, nearFore: 0, duration: 0.35 }, 3.75)
        .to(letters, { opacity: 0, y: -14, duration: 0.25, stagger: 0.03, ease: "power2.in" }, 3.8)
        .to(keeper, { x: 270, y: 113, turn: 0, leftLeg: 10, rightLeg: 10, leftArm: 38, rightArm: 38, duration: 0.6, ease: "power2.inOut" }, 3.7)
        .to(keeper, { x: 256, duration: 0.5, ease: "sine.inOut" }, 4.3)
        .to(ball, { opacity: 0, duration: 0.2 }, 3.9)
        .set(ball, { x: 73, y: 184, ground: 191, scale: 1, spin: 0, inNet: 0 }, 4.15)
        .to(ball, { opacity: 1, duration: 0.25 }, 4.9)
        .set(striker, { dir: -1, stride: 0 }, 4.1)
        .to(striker, { run: 0.8, duration: 0.2 }, 4.1)
        .to(striker, { stride: Math.PI * 5, duration: 1.1, ease: "none" }, 4.1)
        .to(striker, { x: 48, duration: 1.1, ease: "sine.inOut" }, 4.1)
        .to(striker, { run: 0, duration: 0.18 }, 5.06)
        .set(striker, { dir: 1 }, 5.24)
        .to({}, { duration: 0.05 }, 5.24);

    return tl;
}
