import { useRef, useState } from "react";

type Channel = "app" | "ussd";

const CHANNELS: { key: Channel; where: string; sentAs: string; paidBy: string }[] = [
    { key: "app", where: "In the app", sentAs: "Push notification", paidBy: "In the app" },
    { key: "ussd", where: "On any phone", sentAs: "USSD prompt", paidBy: "By USSD" },
];

/** One request on two channels. The first payment settles it. */
export default function RequestToPay() {
    const [paid, setPaid] = useState<Channel | null>(null);
    const [refused, setRefused] = useState(false);
    const phones = useRef<HTMLDivElement>(null);

    const note = refused
        ? "Second try refused. Nobody pays twice."
        : paid
          ? `${CHANNELS.find((c) => c.key === paid)!.paidBy}. The first payment settles it.`
          : "Pay on one side, then try the other.";

    return (
        <>
            <div ref={phones} className="wm-two">
                {CHANNELS.map(({ key, where, sentAs }) => {
                    const settled = paid === key;
                    const turnedDown = refused && !settled;
                    const look = [key === "ussd" && "us", settled && "paid", turnedDown && "no"].filter(Boolean).join(" ");
                    return (
                        <div key={key} className={`wm-ph ${look}`}>
                            <p>{where}</p>
                            <b>Pay request</b>
                            <span>{settled ? "Paid" : turnedDown ? "Already paid" : sentAs}</span>
                            <button
                                type="button"
                                className="wb go"
                                disabled={settled || turnedDown}
                                onClick={() => (paid ? setRefused(true) : setPaid(key))}
                            >
                                Pay
                            </button>
                        </div>
                    );
                })}
            </div>
            <div className="wm-rec">
                <p>The request</p>
                <b>{paid ? "Paid" : "Pending"}</b>
                <span role="status">{note}</span>
            </div>
            <div className="wm-end">
                <button
                    type="button"
                    className="wb q"
                    disabled={!paid}
                    onClick={() => {
                        setPaid(null);
                        setRefused(false);
                        // The first Pay button is live again only after the next paint.
                        requestAnimationFrame(() => phones.current?.querySelector("button")?.focus());
                    }}
                >
                    Send a new request
                </button>
            </div>
        </>
    );
}
