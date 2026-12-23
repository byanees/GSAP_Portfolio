import { useId, useRef } from "react";
import { type Scope, useMotion } from "@/shared/motion/scope";

/** A run is 800,000 notifications in 20 chunks of 40,000. */
const CHUNKS = 20;
const PER_CHUNK = 40;
/** How long one pair of chunks takes here, in ms. */
const PAIR = 300;
/** One square is 1,000 notifications, 16 svg units wide. */
const CELL = 16;

type Worker = { chunk: number; share: number };

const COPY = {
    ready: "800k people to reach, two workers",
    running: "Two workers, one chunk each at a time",
    retrying: "Retrying the ones that failed",
    done: "All sent. Failed ones were retried at the end.",
};

function run(root: HTMLElement, scope: Scope) {
    const grids = [...root.querySelectorAll<SVGSVGElement>("svg")];
    const sent = root.querySelector<HTMLElement>("[data-sent]")!;
    const line = root.querySelector<HTMLElement>("[role=status]")!;
    const button = root.querySelector<HTMLButtonElement>("button")!;
    let turn = 0;

    /** Fills the first `chunks`, and each worker's part of the chunk it has. */
    const draw = (chunks: number, workers: Worker[], failed = true) => {
        for (const grid of grids) {
            const { width, height } = grid.viewBox.baseVal;
            const chunk = width / CHUNKS;
            grid.querySelector("[data-done]")!.setAttribute("width", String(chunks * chunk));
            grid.querySelectorAll("[data-worker]").forEach((rect, i) => {
                const w = workers[i];
                rect.setAttribute("x", String(w ? w.chunk * chunk : 0));
                rect.setAttribute("width", String(w ? chunk : 0));
                rect.setAttribute("height", String(w ? Math.max(CELL, Math.round((w.share * height) / CELL) * CELL) : 0));
            });
            grid.querySelectorAll<SVGElement>("[data-failed]").forEach((mark) => {
                mark.style.display = failed && Number(mark.dataset.failed) < chunks * chunk ? "" : "none";
            });
        }
    };

    const finish = () => {
        draw(CHUNKS, [], false);
        sent.textContent = "800k";
        line.textContent = COPY.done;
        button.textContent = "Run it again";
    };

    const start = () => {
        const mine = ++turn;
        if (scope.calm) {
            finish();
            return;
        }
        const from = performance.now();
        button.textContent = "Start over";
        line.textContent = COPY.running;
        const step = (now: number) => {
            if (mine !== turn) return;
            const ms = Math.max(0, now - from);
            const pair = Math.floor(ms / PAIR);
            const share = (ms % PAIR) / PAIR;
            const ahead = Math.min(1, share * 1.15);
            if (pair >= CHUNKS / 2) {
                draw(CHUNKS, []);
                sent.textContent = "800k";
                line.textContent = COPY.retrying;
                scope.wait(() => mine === turn && finish(), 900);
                return;
            }
            draw(pair * 2, [
                { chunk: pair * 2, share: ahead },
                { chunk: pair * 2 + 1, share },
            ]);
            sent.textContent = `${Math.round((pair * 2 + ahead + share) * PER_CHUNK)}k`;
            scope.frame(step);
        };
        scope.frame(step);
    };

    scope.on(button, "click", start);
    if (scope.calm) finish();
    else {
        draw(0, []);
        sent.textContent = "0";
        line.textContent = COPY.ready;
        // The wrapper has no box of its own, so watch the panel around it.
        scope.seen(root.parentElement!, start, 0.35);
    }
}

/** Squares that fail the first time: how far along, how far down. */
const FAILURES = [
    [0.07, 0.2],
    [0.16, 0.7],
    [0.22, 0.4],
    [0.31, 0.9],
    [0.38, 0.1],
    [0.43, 0.5],
];

/** The page is built with the run part done, so the picture reads without script. */
const DRAWN = 9;

function Grid({ columns, rows, className }: { columns: number; rows: number; className: string }) {
    const id = useId();
    const width = columns * CELL;
    const height = rows * CELL;
    const chunk = width / CHUNKS;
    const fills = { waiting: "#3a3a3a", sent: "#fefefe", working: "#00d4aa" };
    const url = (name: keyof typeof fills) => `url(#${id}${name})`;
    return (
        <svg className={className} viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
            <defs>
                {Object.entries(fills).map(([name, fill]) => (
                    <pattern key={name} id={id + name} width={CELL} height={CELL} patternUnits="userSpaceOnUse">
                        <rect x="2" y="2" width="12" height="12" rx="3" fill={fill} />
                    </pattern>
                ))}
            </defs>
            <rect width={width} height={height} fill={url("waiting")} />
            <rect data-done width={DRAWN * chunk} height={height} fill={url("sent")} />
            {FAILURES.map(([along, down]) => {
                const x = Math.floor(columns * along) * CELL;
                const y = Math.floor(rows * down) * CELL;
                return (
                    <g key={along} data-failed={x}>
                        <rect x={x} y={y} width={CELL} height={CELL} fill="#0f0f0f" />
                        <rect x={x + 3} y={y + 3} width="10" height="10" rx="2.5" fill="none" stroke="#ff6b5e" strokeWidth="2" />
                    </g>
                );
            })}
            <rect data-worker x={DRAWN * chunk} width={chunk} height={height * 0.6} fill={url("working")} />
            <rect data-worker x={(DRAWN + 1) * chunk} width={chunk} height={height * 0.3} fill={url("working")} />
        </svg>
    );
}

/** 800,000 notifications, sent in chunks by two workers. */
export default function SchedulerRun() {
    const root = useRef<HTMLDivElement>(null);
    useMotion(root, run);
    return (
        <div ref={root} style={{ display: "contents" }}>
            <div className="wm-top">
                <p className="wm-num" data-sent>
                    360k
                </p>
                <p className="wm-now" role="status">
                    Worker 1 has chunk 10, worker 2 has chunk 11
                </p>
                <button type="button" className="wb go">
                    Run it
                </button>
            </div>
            <Grid columns={80} rows={10} className="wide" />
            <Grid columns={40} rows={20} className="slim" />
            <p className="wm-cap">One square is 1,000 notifications. Sped up: a real run takes 6-8 minutes.</p>
        </div>
    );
}
