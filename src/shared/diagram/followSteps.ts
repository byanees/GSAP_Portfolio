import type { Scope } from "@/shared/motion/scope";

type View = [x: number, y: number, w: number, h: number];

const WHOLE: View = [0, 0, 1000, 560];
/** On a phone the drawing zooms to the active step. Width over height. */
const PHONE_RATIO = 1.05;

const inStep = (el: SVGElement, step: number) => el.dataset.step!.split(" ").includes(String(step));

/** Lights up one step at a time as its line scrolls past, or on a press, and
 *  runs a packet along that step's wires. */
export function followSteps(root: HTMLElement, scope: Scope) {
    const drawing = root.querySelector<SVGSVGElement>(".dg")!;
    const packets = drawing.querySelector<SVGGElement>(".pk")!;
    const buttons = [...root.querySelectorAll<HTMLButtonElement>(".t-steps button")];
    const parts = [...drawing.querySelectorAll<SVGElement>("[data-step]")];
    const phone = window.matchMedia("(max-width: 700px)");
    let view = WHOLE;
    let current = 1;
    let turn = 0;
    /** A press wins over the scroll for a moment. */
    let heldUntil = 0;

    /** The part of the drawing a step needs. */
    const viewOf = (step: number): View => {
        if (!phone.matches) return WHOLE;
        const boxes = parts.filter((el) => el.dataset.box && inStep(el, step)).map((el) => el.dataset.box!.split(" ").map(Number));
        if (!boxes.length) return WHOLE;
        let x = Math.min(...boxes.map((b) => b[0])) - 16;
        let y = Math.min(...boxes.map((b) => b[1])) - 34;
        let w = Math.max(...boxes.map((b) => b[0] + b[2])) + 16 - x;
        let h = Math.max(...boxes.map((b) => b[1] + b[3])) + 34 - y;
        if (w / h < PHONE_RATIO) {
            x -= (h * PHONE_RATIO - w) / 2;
            w = h * PHONE_RATIO;
        } else {
            y -= (w / PHONE_RATIO - h) / 2;
            h = w / PHONE_RATIO;
        }
        return [x, y, w, h];
    };

    const look = (to: View, mine: number, atOnce: boolean) => {
        const from = view;
        const start = performance.now();
        const step = (now: number) => {
            if (mine !== turn) return;
            const k = atOnce ? 1 : Math.min(1, Math.max(0, now - start) / 550);
            const e = 1 - (1 - k) ** 3;
            view = from.map((v, i) => v + (to[i] - v) * e) as View;
            drawing.setAttribute("viewBox", view.map((v) => v.toFixed(1)).join(" "));
            if (k < 1) scope.frame(step);
        };
        step(start);
    };

    const send = (wire: SVGPathElement, order: number, mine: number) => {
        const length = wire.getTotalLength();
        const packet = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        packet.setAttribute("r", "8");
        packet.style.opacity = "0";
        packets.append(packet);
        const start = performance.now() + 300 + order * 90;
        const step = (now: number) => {
            if (mine !== turn) return;
            const k = Math.max(0, Math.min(1, (now - start) / 900));
            const e = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
            const at = wire.getPointAtLength(length * e);
            packet.setAttribute("cx", String(at.x));
            packet.setAttribute("cy", String(at.y));
            packet.style.opacity = now < start ? "0" : "1";
            if (k < 1) scope.frame(step);
            else packet.remove();
        };
        scope.frame(step);
    };

    const go = (step: number, still = false) => {
        current = step;
        const mine = ++turn;
        const quiet = still || scope.calm;
        buttons.forEach((b, i) => b.setAttribute("aria-pressed", String(i + 1 === step)));
        for (const el of parts) el.classList.toggle("lit", inStep(el, step));
        look(viewOf(step), mine, quiet);
        packets.replaceChildren();
        if (!quiet) drawing.querySelectorAll<SVGPathElement>(".w.lit").forEach((wire, i) => send(wire, i, mine));
    };

    buttons.forEach((button, i) =>
        scope.on(button, "click", () => {
            heldUntil = performance.now() + 900;
            go(i + 1);
        }),
    );
    // The step whose line crosses the middle of the screen is the current one.
    buttons.forEach((button, i) =>
        scope.visible(
            button,
            (visible) => {
                if (visible && performance.now() > heldUntil && current !== i + 1) go(i + 1);
            },
            0,
            "-48% 0px -48% 0px",
        ),
    );
    const refit = () => go(current, true);
    phone.addEventListener("change", refit);
    scope.onEnd(() => phone.removeEventListener("change", refit));

    go(1, true);
    scope.seen(drawing, () => go(current), 0.4);
}
