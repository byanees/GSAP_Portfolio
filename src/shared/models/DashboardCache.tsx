import { useRef, useState } from "react";
import { Say } from "./parts";

/** How long an answer stays in the cache here, in ms. Matches .wm-ttl.run. */
const TTL = 8000;
/** Bar heights for the nine little charts: 4 investor, 5 admin. */
const CHARTS = [
    [9, 16, 12],
    [14, 8, 18],
    [7, 13, 17],
    [16, 11, 9],
    [10, 17, 13],
    [8, 12, 18],
    [15, 9, 14],
    [12, 18, 8],
    [9, 14, 16],
];
const nameOf = (i: number) => (i < 4 ? `Investor dashboard ${i + 1}` : `Admin dashboard ${i - 3}`);

const Line = ({ live }: { live: boolean }) => (
    <svg className={live ? "wm-li go" : "wm-li"} viewBox="0 0 120 12" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 6H120" stroke="#b7b7b7" strokeWidth="3" />
    </svg>
);

/** One API per dashboard, with a short cache in front of the other system. */
export default function DashboardCache() {
    /** When each dashboard last reached the other system. */
    const asked = useRef<Record<number, number>>({});
    const [last, setLast] = useState<{ dashboard: number; cached: boolean; call: number } | null>(null);

    const load = (dashboard: number) => {
        const now = performance.now();
        const cached = now - (asked.current[dashboard] ?? -TTL) < TTL;
        if (!cached) asked.current[dashboard] = now;
        setLast((was) => ({ dashboard, cached, call: (was?.call ?? 0) + (cached ? 0 : 1) }));
    };
    const asking = last !== null && !last.cached;

    return (
        <>
            <div className="wm-dl">
                <div className="wm-das" role="group" aria-label="Load a dashboard">
                    {CHARTS.map((bars, i) => (
                        <button
                            key={nameOf(i)}
                            type="button"
                            className={last?.dashboard === i ? "wm-da on" : "wm-da"}
                            aria-label={nameOf(i)}
                            onClick={() => load(i)}
                        >
                            <svg viewBox="0 0 48 30" aria-hidden="true">
                                {bars.map((height, j) => (
                                    <rect key={j} x={6 + j * 14} y={26 - height} width="8" height={height} rx="2" fill="currentColor" />
                                ))}
                            </svg>
                        </button>
                    ))}
                </div>
                <Line live={last !== null} />
                <div className="wm-bx">
                    <b>Our API</b>
                    <span>One per dashboard</span>
                    {/* A new key restarts the countdown on every real call. */}
                    <i key={last?.call ?? 0} className={last ? "wm-ttl run" : "wm-ttl"} />
                </div>
                <Line live={asking} />
                <div className={asking ? "wm-bx ex hit" : "wm-bx ex"}>
                    <b>Other system</b>
                    <span>Owns the data</span>
                </div>
            </div>
            {last === null ? (
                <Say strong="Press a dashboard.">Then press it again before the cache runs out.</Say>
            ) : last.cached ? (
                <Say strong="From the cache.">{nameOf(last.dashboard)} never left our API.</Say>
            ) : (
                <Say strong="One call.">{nameOf(last.dashboard)} asked our API, which asked the other system.</Say>
            )}
        </>
    );
}
