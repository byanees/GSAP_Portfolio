import { clamp, type Scope } from "@/shared/motion/scope";

/** From a card's top edge up to the thread. */
const HANG = 14;
/** Width of a closed card and its gap, on a wide screen. */
const CLOSED = 168;

type Swing = { angle: number; velocity: number; x: number | null };
type Point = [number, number];

/** Cards on a slack thread. The open one is the heavy one, so the thread dips
 *  where it hangs. On small screens the open review hangs below, on a string. */
export function hangTheReviews(rope: HTMLElement, scope: Scope) {
    const line = (name: string) => rope.querySelector<SVGPathElement>(`[data-line="${name}"]`)!;
    const list = rope.querySelector<HTMLElement>("ul")!;
    const items = [...rope.querySelectorAll<HTMLElement>(".hang")];
    const cards = items.map((li) => li.querySelector<HTMLElement>(".hc")!);
    const buttons = items.map((li) => li.querySelector<HTMLElement>(".mini")!);
    const reviews = items.map((li) => li.querySelector<HTMLElement>(".full")!);
    const swings: Swing[] = items.map(() => ({ angle: 0, velocity: 0, x: null }));
    const n = items.length;

    let open = Math.max(
        0,
        items.findIndex((li) => li.classList.contains("on")),
    );
    /** Where the weight hangs, following the open card. */
    let weight: number | null = null;
    let openY = 0;
    let running = false;
    let until = 0;

    const stacked = () => window.innerWidth <= 1100;

    /** The thread's height at x: a gentle sag, plus a dip under the open card. */
    const threadAt = (x: number, width: number) => {
        const small = stacked();
        const t = clamp(x / width, 0, 1);
        const at = weight ?? width / 2;
        const dip = x < at ? x / at : (width - x) / (width - at);
        return (small ? 14 : 26) + (small ? 26 : 44) * 4 * t * (1 - t) + (small ? 16 : 46) * dip;
    };

    const size = () => {
        const small = stacked();
        const inner = list.clientWidth - parseFloat(getComputedStyle(list).paddingLeft || "0") * 2;
        if (!small) rope.style.setProperty("--fw", `${Math.max(420, inner - (n - 1) * CLOSED - 64)}px`);
        const heights = reviews.map((r) => r.offsetHeight);
        cards.forEach((card, i) => (card.style.height = !small && i === open ? `${heights[i]}px` : ""));
        list.style.height = `${small ? heights[open] + (window.innerWidth <= 700 ? 196 : 226) : Math.max(...heights) + 176}px`;
    };

    /** Draws one frame. True while anything still moves. */
    const paint = () => {
        const width = rope.clientWidth;
        const small = stacked();
        const xs = items.map((li) => li.offsetLeft + li.offsetWidth / 2);
        let busy = false;

        weight ??= xs[open];
        const left = xs[open] - weight;
        weight += scope.calm ? left : left * 0.14;
        if (Math.abs(left) > 0.3) busy = true;

        items.forEach((_, i) => {
            const s = swings[i];
            if (s.x !== null && !scope.calm) s.velocity -= (xs[i] - s.x) * 0.05;
            s.x = xs[i];
            s.velocity = (s.velocity - s.angle * 0.035) * 0.93;
            s.angle = scope.calm ? 0 : clamp(s.angle + s.velocity, -9, 9);
            if (Math.abs(s.angle) + Math.abs(s.velocity) > 0.03) busy = true;
            const y = threadAt(xs[i], width);
            cards[i].style.transform = `translateY(${(y + HANG).toFixed(1)}px) rotate(${s.angle.toFixed(2)}deg)`;
            reviews[i].style.transform = small ? "" : cards[i].style.transform;
            if (i === open) openY = y;
        });

        let thread = "";
        for (let i = 0; i <= 60; i++) {
            const x = -10 + ((width + 20) * i) / 60;
            thread += `${i ? "L" : "M"}${x.toFixed(1)} ${threadAt(clamp(x, 0, width), width).toFixed(1)}`;
        }
        line("thread").setAttribute("d", thread);
        line("shadow").setAttribute("d", thread);

        // The twist: one short slanted strand every 9px.
        let twist = "";
        for (let x = 0; x < width; x += 9) {
            const y = threadAt(x, width);
            const slope = (threadAt(x + 1, width) - y) * 3.4;
            twist += `M${(x - 3.4).toFixed(1)} ${(y + 3.8 - slope).toFixed(1)}Q${x} ${(y + 1.4).toFixed(1)} ${(x + 3.4).toFixed(1)} ${(y - 3.8 + slope).toFixed(1)}`;
        }
        line("twist").setAttribute("d", twist);

        let string = "";
        let stringTwist = "";
        if (small) {
            const top = openY + HANG + buttons[open].offsetHeight + 8;
            const bottom = reviews[open].offsetTop + 14;
            const curve: Point[] = [
                [xs[open], top - 8],
                [xs[open], top + 34],
                [width / 2, bottom - 40],
                [width / 2, bottom],
            ];
            const at = (t: number, axis: 0 | 1) => {
                const r = 1 - t;
                return (
                    r * r * r * curve[0][axis] +
                    3 * r * r * t * curve[1][axis] +
                    3 * r * t * t * curve[2][axis] +
                    t * t * t * curve[3][axis]
                );
            };
            const [from, ...rest] = curve.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`);
            string = `M${from}C${rest.join(" ")}`;
            for (let i = 1; i < 14; i++) {
                const x = at(i / 14, 0);
                const y = at(i / 14, 1);
                stringTwist += `M${(x - 2.8).toFixed(1)} ${(y + 2.6).toFixed(1)}L${(x + 2.8).toFixed(1)} ${(y - 2.6).toFixed(1)}`;
            }
        }
        line("string").setAttribute("d", string);
        line("string-twist").setAttribute("d", stringTwist);
        return busy;
    };

    const loop = () => {
        if (paint() || performance.now() < until) scope.frame(loop);
        else running = false;
    };
    const go = (ms: number) => {
        until = performance.now() + ms;
        if (running) return;
        running = true;
        scope.frame(loop);
    };

    const show = (to: number, focus: boolean) => {
        const next = (to + n) % n;
        if (next !== open) {
            const side = next > open ? 1 : -1;
            open = next;
            items.forEach((li, k) => {
                li.classList.toggle("on", k === open);
                buttons[k].setAttribute("aria-expanded", String(k === open));
                swings[k].velocity += side * (k === open ? 1.1 : 0.5);
            });
        }
        size();
        if (scope.calm) paint();
        else go(900);
        if (focus) (stacked() ? buttons[open] : reviews[open]).focus({ preventScroll: true });
    };

    buttons.forEach((button, i) => {
        scope.on(button, "click", () => show(i, true));
        scope.on(button, "pointerenter", (e) => {
            if (e.pointerType !== "mouse" || i === open || scope.calm) return;
            swings[i].velocity += 0.7;
            go(300);
        });
    });
    scope.on(rope, "keydown", (e) => {
        const by = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (!by) return;
        e.preventDefault();
        show(open + by, true);
    });

    // A sideways swipe turns to the next review; anything else is a scroll.
    let startX = 0;
    let startY = 0;
    scope.on(
        rope,
        "touchstart",
        (e) => {
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
        },
        { passive: true },
    );
    scope.on(
        rope,
        "touchend",
        (e) => {
            const dx = e.changedTouches[0].clientX - startX;
            const dy = e.changedTouches[0].clientY - startY;
            if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) show(open + (dx < 0 ? 1 : -1), false);
        },
        { passive: true },
    );

    const fit = () => {
        size();
        weight = null;
        for (const s of swings) s.x = null;
        paint();
        // The open card's width eases to its new size, so the thread follows it.
        if (!scope.calm) go(900);
    };
    scope.on(window, "resize", fit);
    void document.fonts?.ready.then(() => {
        if (!scope.ended) fit();
    });
    fit();

    scope.seen(rope, () => {
        if (scope.calm) return;
        swings.forEach((s, i) => (s.velocity += 1.2 - i * 0.15));
        go(900);
    });
}
