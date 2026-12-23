import { type CSSProperties, useState } from "react";
import { Choice, Say } from "./parts";

const LIMIT = 10;
const MOST = 24;
const count = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

/** Traffic against a connection limit: a connection each, or one shared. */
export default function RedisConnections() {
    const [shared, setShared] = useState(0);
    const [traffic, setTraffic] = useState(14);
    const over = Math.max(0, traffic - LIMIT);
    const requests = Array.from({ length: traffic }, (_, i) => (traffic === 1 ? 150 : 14 + (i * 272) / (traffic - 1)));

    return (
        <>
            <Choice
                aria-label="How requests reach Redis"
                options={["A connection each", "One shared"]}
                picked={shared}
                onPick={setShared}
            />
            <svg className="wm-rd" viewBox="0 0 480 300" aria-hidden="true">
                <g fill="none" strokeLinecap="round">
                    {requests.map((y, i) =>
                        shared ? (
                            <path key={i} d={`M20 ${y}C130 ${y} 130 150 220 150`} stroke="#8a8a8a" strokeWidth="2" />
                        ) : (
                            <path
                                key={i}
                                d={`M20 ${y}H345`}
                                stroke={i < LIMIT ? "#0f0f0f" : "#e3262b"}
                                strokeWidth="3"
                                strokeDasharray={i < LIMIT ? undefined : "3 9"}
                            />
                        ),
                    )}
                    {shared ? <path d="M220 150H330" stroke="#00d4aa" strokeWidth="12" /> : null}
                </g>
                <rect x="330" y="0" width="150" height="300" rx="24" fill="#0f0f0f" />
                <text x="405" y="157" textAnchor="middle" fontSize="26" fontWeight="600" fill="#fefefe">
                    Redis
                </text>
            </svg>
            {shared ? (
                <Say strong="1 connection.">{count(traffic, "request shares", "requests share")} it, and nothing times out.</Say>
            ) : (
                <Say strong={`${count(traffic, "connection", "connections")}.`}>
                    {over
                        ? `The limit here is ${LIMIT}, so ${count(over, "request times", "requests time")} out.`
                        : `The limit here is ${LIMIT}. Drag the traffic up.`}
                </Say>
            )}
            <label className="wm-sl">
                <span>Traffic</span>
                <input
                    type="range"
                    min={1}
                    max={MOST}
                    value={traffic}
                    onChange={(e) => setTraffic(Number(e.target.value))}
                    style={{ "--v": `${((traffic - 1) / (MOST - 1)) * 100}%` } as CSSProperties}
                />
            </label>
        </>
    );
}
