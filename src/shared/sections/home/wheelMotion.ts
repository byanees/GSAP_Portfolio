import type { Scope } from "@/shared/motion/scope";

/** How far the wheel leans toward the next card, as a hint on small screens. */
const NUDGE = 0.17;

/** The cards sit on the rim of a wheel far bigger than the screen. One sprung
 *  position, and everything is drawn from it. */
export function turnTheWheel(section: HTMLElement, scope: Scope) {
    const fan = section.querySelector<HTMLElement>(".fan")!;
    const hint = section.querySelector<HTMLElement>(".swipe")!;
    const cards = [...fan.querySelectorAll<HTMLElement>(".role-card")];
    const dots = [...section.querySelectorAll<HTMLElement>(".dots")];
    const n = cards.length;
    const wrap = (v: number) => ((v % n) + n) % n;
    /** The short way round from one position to another. */
    const between = (v: number) => wrap(v + n / 2) - n / 2;

    let position = 0;
    let target = 0;
    let velocity = 0;
    let running = false;
    let current = -1;
    let touched = false;

    const draw = () => {
        cards.forEach((card, k) => {
            const d = between(k - position);
            card.style.setProperty("--d", d.toFixed(4));
            card.style.visibility = Math.abs(d) > 1.75 ? "hidden" : "visible";
            card.style.zIndex = Math.abs(d) < 0.5 ? "3" : "2";
        });
        const now = wrap(Math.round(position));
        if (now === current) return;
        if (current > -1) hint.classList.add("done");
        current = now;
        cards.forEach((card, k) => {
            card.classList.toggle("cur", k === now);
            // Only the front card's links can be reached.
            card.querySelectorAll<HTMLElement>("a").forEach((a) => (a.tabIndex = k === now ? 0 : -1));
        });
        for (const row of dots) [...row.children].forEach((dot, k) => dot.classList.toggle("on", k === now));
    };

    const step = () => {
        velocity = (velocity + (target - position) * 0.07) * 0.74;
        position += velocity;
        if (Math.abs(target - position) < 0.0008 && Math.abs(velocity) < 0.0008) {
            position = target;
            velocity = 0;
            running = false;
            draw();
            return;
        }
        draw();
        scope.frame(step);
    };

    const go = (to: number) => {
        target = to;
        if (scope.calm) {
            position = to;
            draw();
        } else if (!running) {
            running = true;
            scope.frame(step);
        }
    };

    // Sideways moves the wheel, a tap stays a tap, up and down still scrolls the page.
    let down = false;
    let moved = false;
    let startX = 0;
    let startPosition = 0;
    let lastX = 0;
    let rate = 0;
    const perPixel = () => -1 / (cards[0].offsetWidth * 1.05 || 1);

    scope.on(fan, "dragstart", (e) => e.preventDefault());
    scope.on(fan, "pointerdown", (e) => {
        if (e.button) return;
        down = touched = true;
        moved = false;
        startX = lastX = e.clientX;
        startPosition = position;
        rate = 0;
    });
    scope.on(window, "pointermove", (e) => {
        if (!down) return;
        const dx = e.clientX - startX;
        if (!moved) {
            if (Math.abs(dx) < 6) return;
            moved = true;
            fan.classList.add("held");
        }
        rate = rate * 0.6 + (e.clientX - lastX) * 0.4;
        lastX = e.clientX;
        position = target = startPosition + dx * perPixel();
        velocity = 0;
        draw();
    });
    const letGo = () => {
        if (!down) return;
        down = false;
        fan.classList.remove("held");
        if (!moved) return;
        // A flick carries on by a few frames, but never past the next card.
        const flick = position + rate * 6 * perPixel();
        go(Math.round(Math.max(position - 0.75, Math.min(position + 0.75, flick))));
        scope.wait(() => (moved = false), 0);
    };
    scope.on(window, "pointerup", letGo);
    scope.on(window, "pointercancel", letGo);
    // The click that ends a drag opens nothing.
    scope.on(
        fan,
        "click",
        (e) => {
            if (!moved) return;
            e.preventDefault();
            e.stopPropagation();
        },
        { capture: true },
    );
    cards.forEach((card, k) =>
        scope.on(card, "click", () => {
            if (k === current) return;
            const from = Math.round(target);
            go(from + between(k - from));
        }),
    );
    scope.on(fan, "keydown", (e) => {
        const by = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (!by) return;
        e.preventDefault();
        touched = true;
        go(Math.round(target) + by);
    });

    draw();

    // Small screens, once: as the first card arrives the wheel leans toward the
    // next one and settles back.
    if (window.innerWidth <= 1000 && !scope.calm)
        scope.seen(fan, () =>
            scope.wait(() => {
                if (touched) return;
                hint.classList.add("nudge");
                go(NUDGE);
                scope.wait(() => {
                    if (target === NUDGE) go(0);
                }, 480);
            }, 350),
        );
}
