import { useState } from "react";

const SEATS = Array.from({ length: 24 }, (_, i) => i + 1);
const TAKEN = [2, 3, 7, 9, 12, 13, 18, 20];

/** Pick a seat, pay from the wallet, get the ticket. */
export default function BusSeats() {
    const [seat, setSeat] = useState(14);
    const [paid, setPaid] = useState(false);
    const [mine, setMine] = useState<number[]>([]);
    const taken = (n: number) => TAKEN.includes(n) || mine.includes(n);

    const pay = () => {
        if (!paid) {
            setPaid(true);
            return;
        }
        // "Pick another": the seat just bought is taken now, unless it was the last.
        const left = SEATS.filter((n) => n !== seat && !taken(n));
        setMine(left.length ? [...mine, seat] : []);
        setSeat(left[0] ?? 14);
        setPaid(false);
    };

    return (
        <>
            <div className="wm-seats" role="group" aria-label="Pick a seat">
                {SEATS.map((n) => (
                    <button
                        key={n}
                        type="button"
                        className="wm-se"
                        aria-pressed={n === seat}
                        aria-label={taken(n) ? `Seat ${n}, taken` : `Seat ${n}`}
                        disabled={taken(n)}
                        onClick={() => {
                            setSeat(n);
                            setPaid(false);
                        }}
                    >
                        {n}
                    </button>
                ))}
            </div>
            <div className="wm-tk">
                <p role="status">
                    <b>{paid ? `Seat ${seat} is yours.` : `Seat ${seat}`}</b>
                    {paid ? " Ticket emailed." : null}
                </p>
                <button type="button" className="wb go" onClick={pay}>
                    {paid ? "Pick another" : "Pay from wallet"}
                </button>
            </div>
        </>
    );
}
