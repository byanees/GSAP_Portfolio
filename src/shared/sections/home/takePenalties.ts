import type { Scope } from "@/shared/motion/scope";

/** Where the ball ends up for each corner, in the order of the buttons. */
const SHOTS = [
    [-130, -178],
    [0, -184],
    [130, -178],
    [-130, -78],
    [0, -72],
    [130, -78],
];
/** The keeper's dive to the same six places: x, y, lean. */
const DIVES = [
    [-128, -28, -52],
    [0, -40, 0],
    [128, -28, 52],
    [-128, 38, -80],
    [0, 8, 0],
    [128, 38, 80],
];

/** The keeper guesses one corner in six. */
export function takePenalties(card: HTMLElement, scope: Scope) {
    const ball = card.querySelector<SVGElement>("#football")!;
    const keeper = card.querySelector<SVGElement>("#keeper")!;
    const line = card.querySelector<HTMLElement>("[role=status]")!;
    let shots = 0;
    let goals = 0;
    let busy = false;

    card.querySelectorAll<HTMLElement>(".aim button").forEach((button, aim) =>
        scope.on(button, "click", () => {
            if (busy) return;
            busy = true;
            const guess = Math.floor(Math.random() * DIVES.length);
            const [x, y] = SHOTS[aim];
            const [dx, dy, lean] = DIVES[guess];
            ball.style.transform = `translate(${x}px, ${y}px) scale(.62)`;
            keeper.style.transform = `translate(${dx}px, ${dy}px) rotate(${lean}deg)`;
            scope.wait(
                () => {
                    const scored = guess !== aim;
                    shots++;
                    if (scored) goals++;
                    const b = document.createElement("b");
                    b.textContent = scored ? "Goal." : "Saved.";
                    line.replaceChildren(b, ` ${goals} from ${shots}.`);
                },
                scope.calm ? 0 : 420,
            );
            scope.wait(
                () => {
                    ball.style.transform = keeper.style.transform = "";
                    busy = false;
                },
                scope.calm ? 500 : 1500,
            );
        }),
    );
}
