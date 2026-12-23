import { clamp, type Scope } from "@/shared/motion/scope";

/** How long the ball takes to reach the stumps, and when to hit it. */
const RUN_UP = 1150;
const SWEET_SPOT = 0.8;
/** Where the ball waits, in svg units. */
const START = { x: 452, y: 92 };
const BAT_REST = "rotate(18 128 96)";

type Hit = { at: number; x: number; y: number; runs: 1 | 4 | 6 };

const count = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

/** Six balls. How close the tap is to the sweet spot decides the runs. */
export function playCricket(card: HTMLElement, scope: Scope) {
    const part = (id: string) => card.querySelector<SVGElement>(`#${id}`)!;
    const ball = part("ball");
    const seam = part("seam");
    const bat = part("bat");
    const stumps = part("stumps");
    const button = card.querySelector<HTMLButtonElement>(".go")!;
    const slots = [...card.querySelectorAll<HTMLElement>("#over li")];
    const line = card.querySelector<HTMLElement>("[role=status]")!;

    let live = false;
    let bowledAt = 0;
    let hit: Hit | null = null;
    let bowled = 0;
    let runs = 0;
    let wickets = 0;

    const say = (strong: string, rest = "") => {
        const b = document.createElement("b");
        b.textContent = strong;
        line.replaceChildren(...(strong ? [b, ` ${rest}`] : [rest]));
    };
    const putBall = (x: number, y: number) => {
        ball.setAttribute("cx", x.toFixed(1));
        ball.setAttribute("cy", y.toFixed(1));
        seam.setAttribute("transform", `translate(${(x - START.x).toFixed(1)} ${(y - START.y).toFixed(1)})`);
    };

    const finish = (result: "W" | Hit["runs"], words: string) => {
        live = false;
        const slot = slots[bowled];
        slot.textContent = String(result);
        slot.className = result === "W" ? "no" : result > 3 ? "big" : "on";
        if (result === "W") wickets++;
        else runs += result;
        bowled++;
        const over = bowled === slots.length;
        button.textContent = over ? "New over" : "Bowl";
        say(words, over ? `${count(runs, "run")}, ${count(wickets, "wicket")}.` : "");
        scope.wait(
            () => {
                if (live) return;
                putBall(START.x, START.y);
                bat.setAttribute("transform", BAT_REST);
            },
            scope.calm ? 0 : 900,
        );
    };

    const fly = (now: number) => {
        if (!live) return;
        if (hit) {
            const q = clamp((now - hit.at) / 650, 0, 1);
            const far = hit.runs === 6 ? 420 : 480;
            const high = { 6: 250, 4: 20, 1: 30 }[hit.runs];
            putBall(hit.x + q * far, hit.y - q * high * (hit.runs === 4 ? -1 : 1));
            bat.setAttribute("transform", `rotate(${18 - 78 * Math.min(1, q * 4)} 128 96)`);
            if (q < 1) scope.frame(fly);
            else finish(hit.runs, { 6: "Six.", 4: "Four.", 1: "One run." }[hit.runs]);
            return;
        }
        const u = (now - bowledAt) / RUN_UP;
        // It drops to the pitch, bounces, and rises onto the bat.
        putBall(START.x - u * (START.x - 62), u < 0.62 ? START.y + (u / 0.62) ** 2 * 117 : 209 - Math.sin(((u - 0.62) / 0.38) * 1.5) * 46);
        if (u >= 1) {
            stumps.classList.add("hit");
            scope.wait(() => stumps.classList.remove("hit"), 700);
            finish("W", "Bowled.");
            return;
        }
        scope.frame(fly);
    };

    const swing = () => {
        if (hit) return;
        const now = performance.now();
        const u = (now - bowledAt) / RUN_UP;
        const off = Math.abs(u - SWEET_SPOT);
        if (off < 0.17 && u < 1) {
            hit = {
                at: now,
                x: Number(ball.getAttribute("cx")),
                y: Number(ball.getAttribute("cy")),
                runs: off < 0.05 ? 6 : off < 0.1 ? 4 : 1,
            };
        } else {
            bat.setAttribute("transform", "rotate(-60 128 96)");
            say(u < SWEET_SPOT ? "Too early." : "Too late.");
        }
    };

    const press = () => {
        if (live) {
            swing();
            return;
        }
        if (bowled === slots.length) {
            bowled = runs = wickets = 0;
            for (const slot of slots) {
                slot.textContent = "";
                slot.className = "";
            }
        }
        live = true;
        hit = null;
        bowledAt = performance.now();
        bat.setAttribute("transform", BAT_REST);
        button.textContent = "Hit";
        say("", "Hit as it reaches the bat.");
        scope.frame(fly);
    };

    // On pointerdown, not click: the click arrives when the finger lifts, which is
    // too late to time a ball by.
    scope.on(button, "pointerdown", (e) => {
        if (e.button) return;
        e.preventDefault();
        button.focus({ preventScroll: true });
        press();
    });
    scope.on(button, "keydown", (e) => {
        if ((e.key !== " " && e.key !== "Enter") || e.repeat) return;
        e.preventDefault();
        press();
    });
    // A click with no pointer behind it, from a screen reader or voice control.
    scope.on(button, "click", (e) => {
        if (e.detail === 0 && !(e as PointerEvent).pointerType) press();
    });
}
