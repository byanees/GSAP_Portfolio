import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { ABOUT } from "@/data/pages/about";
import { prefersStill, usePlayWhenSeen } from "./play";

const COPY = ABOUT.outside.weightStack;
/** Five plates, for five days a week. Counted from zero. */
const USUAL = 4;
const NOTE_MS = 4500;

const wait = (ms: number) => new Promise((done) => window.setTimeout(done, prefersStill() ? 0 : ms));

/**
 * A weight stack whose pin can be moved: press a plate, use the arrow keys, or
 * drag the pin. The plates are radio buttons underneath, so it works without a
 * pointer. A line about the chosen weight shows after each change, then leaves.
 */
export default function WeightStack() {
    const rig = useRef<HTMLFieldSetElement>(null);
    const [plate, setPlate] = useState(USUAL);
    const [pin, setPin] = useState({ at: USUAL, out: false, held: false, up: false });
    const [note, setNote] = useState<{ plate: number; shown: boolean } | null>(null);
    // Each move takes a number, and stops once a later one has started.
    const move = useRef(0);
    const patch = useCallback((next: Partial<typeof pin>) => setPin((now) => ({ ...now, ...next })), []);

    const lift = useCallback(async () => {
        if (prefersStill()) return;
        const me = ++move.current;
        patch({ up: true });
        await wait(900);
        if (me === move.current) patch({ up: false });
    }, [patch]);

    useEffect(() => {
        const moves = move;
        return () => {
            moves.current++;
        };
    }, []);

    useEffect(() => {
        if (!note?.shown) return;
        const timer = window.setTimeout(() => setNote({ ...note, shown: false }), NOTE_MS);
        return () => window.clearTimeout(timer);
    }, [note]);

    usePlayWhenSeen(rig, lift);

    const choose = async (next: number) => {
        const me = ++move.current;
        const overtaken = () => me !== move.current;
        setPlate(next);
        setNote({ plate: next, shown: true });
        if (pin.up) {
            patch({ up: false });
            await wait(420);
            if (overtaken()) return;
        }
        patch({ out: true });
        await wait(190);
        if (overtaken()) return;
        patch({ at: next });
        await wait(220);
        if (overtaken()) return;
        patch({ out: false });
        await wait(220);
        if (!overtaken()) lift();
    };

    const grab = (e: PointerEvent<HTMLElement>) => {
        e.preventDefault();
        move.current++;
        e.currentTarget.setPointerCapture(e.pointerId);
        patch({ at: plate, up: false, out: true, held: true });
    };
    const drag = (e: PointerEvent<HTMLElement>) => {
        if (!pin.held || !rig.current) return;
        const { top, height } = rig.current.getBoundingClientRect();
        const count = COPY.plates.length;
        const over = Math.max(0, Math.min(count - 1, Math.floor(((e.clientY - top) / height) * count)));
        if (over === plate) return;
        setPlate(over);
        setNote({ plate: over, shown: true });
        patch({ at: over });
    };
    const release = async () => {
        if (!pin.held) return;
        const me = ++move.current;
        patch({ out: false, held: false });
        await wait(220);
        if (me === move.current) lift();
    };

    const names = (...list: (string | false)[]) => list.filter(Boolean).join(" ");
    return (
        <>
            <p className={names("weights__note", !!note?.shown && "is-shown")} aria-live="polite">
                {note && (
                    <>
                        <strong>{COPY.plates[note.plate].count}</strong> {COPY.plates[note.plate].line}
                    </>
                )}
            </p>
            <fieldset ref={rig} className="weights" aria-label={COPY.label}>
                <span className="weights__rod weights__rod--left" />
                <span className="weights__rod weights__rod--right" />
                <span className={names("weights__hoist", pin.up && "is-up")} />
                {COPY.plates.map(({ count }, i) => (
                    <label
                        key={count}
                        className={names("weights__plate", i === plate && "is-chosen", pin.up && i <= pin.at && "is-up")}
                        onClick={(e) => {
                            // Pressing the chosen plate lifts it again.
                            if (i === plate && !(e.target instanceof HTMLInputElement)) lift();
                        }}
                    >
                        <input type="radio" name="weight-stack" aria-label={count.replace(".", "")} checked={i === plate} onChange={() => choose(i)} />
                        <span>{i + 1}</span>
                    </label>
                ))}
                <span
                    className={names("weights__pin", pin.out && "is-out", pin.held && "is-held", pin.up && "is-up")}
                    style={{ "--at": pin.at } as CSSProperties}
                    aria-hidden="true"
                    onPointerDown={grab}
                    onPointerMove={drag}
                    onPointerUp={release}
                    onPointerCancel={release}
                >
                    <span />
                </span>
            </fieldset>
        </>
    );
}
