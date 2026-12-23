import { type CSSProperties, useEffect, useRef, useState } from "react";

/** Open connections against the limit, with the traffic on a slider. The type
 *  stays one size, so the drawing is laid out again for each width. */
export default function RedisTraffic({ caption }: { caption: string }) {
    const box = useRef<HTMLDivElement>(null);
    const [w, setW] = useState(680);
    const [traffic, setTraffic] = useState(100);

    useEffect(() => {
        const svg = box.current?.firstElementChild;
        if (!svg) return;
        const watch = new ResizeObserver(() => setW(svg.clientWidth || 680));
        watch.observe(svg);
        return () => watch.disconnect();
    }, []);

    const h = w < 560 ? 300 : 380;
    const limit = h * 0.3;
    const base = h * 0.72;
    const top = base - (traffic / 100) * (base - h * 0.09);
    const past = top < limit;
    const curve =
        `M0 ${base + 6}C${w * 0.24} ${base + 4} ${w * 0.32} ${base - (base - top) * 0.1} ${w * 0.42} ${base - (base - top) * 0.55}` +
        `S${w * 0.57} ${top} ${w * 0.65} ${top} ${w * 0.8} ${base - 6} ${w} ${base}`;

    return (
        <figure className="p-fig">
            <div ref={box} className="p-cv">
                <svg
                    viewBox={`0 0 ${w} ${h}`}
                    style={{ height: h }}
                    role="img"
                    aria-label="Line chart of open Redis connections against the connection limit"
                    fontSize="16"
                    fill="none"
                    strokeLinecap="round"
                >
                    <path d={`M0 ${limit}H${w}`} stroke="#8a8a8a" strokeWidth="2" strokeDasharray="3 9" />
                    <text y={limit - 14} fill="#b7b7b7">
                        Connection limit
                    </text>
                    <path d={curve} stroke="#fefefe" strokeWidth="5" />
                    <text y={base + 28} fill="#fefefe">
                        A connection per request
                    </text>
                    <path d={`M4 ${h - 14}H${w - 4}`} stroke="#00d4aa" strokeWidth="7" />
                    <text y={h - 32} fill="#00d4aa">
                        One multiplexed connection
                    </text>
                    {past ? (
                        <text x={w * 0.65} y={Math.max(16, top - 10)} textAnchor="middle" fill="#fefefe">
                            Timeouts
                        </text>
                    ) : null}
                </svg>
            </div>
            <div className="p-dr">
                <label htmlFor="redis-traffic">Drag the traffic</label>
                <input
                    id="redis-traffic"
                    type="range"
                    min={0}
                    max={100}
                    value={traffic}
                    aria-describedby="redis-traffic-says"
                    onChange={(e) => setTraffic(Number(e.target.value))}
                    style={{ "--v": `${traffic}%` } as CSSProperties}
                />
                <output id="redis-traffic-says" htmlFor="redis-traffic">
                    {past ? "Past the limit. Requests start to time out." : "Under the limit. Nobody notices."}
                </output>
            </div>
            <figcaption>{caption}</figcaption>
        </figure>
    );
}
