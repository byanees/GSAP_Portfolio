import { useEffect, useRef, useState } from "react";

type StepName = "apply" | "correct" | "review" | "decide" | "issued" | "rejected";
type Move = { label: string; to: StepName; log?: string; main?: boolean };

const ROLES = ["Investor", "Admin reviewer", "Approver", "Issued"];
const AGAIN: Move = { label: "Start again", to: "apply", main: true };

const STEPS: Record<StepName, { role: number; title: string; moves: Move[] }> = {
    apply: { role: 0, title: "The investor applies", moves: [{ label: "Submit", to: "review", log: "Submitted", main: true }] },
    correct: { role: 0, title: "The investor corrects it", moves: [{ label: "Resubmit", to: "review", log: "Resubmitted", main: true }] },
    review: {
        role: 1,
        title: "The admin reviews it",
        moves: [
            { label: "Send it back", to: "correct", log: "Sent back" },
            { label: "Pass to the approver", to: "decide", log: "Reviewed", main: true },
        ],
    },
    decide: {
        role: 2,
        title: "The approver decides",
        moves: [
            { label: "Reject", to: "rejected", log: "Rejected" },
            { label: "Return to review", to: "review", log: "Returned" },
            { label: "Approve", to: "issued", log: "Approved", main: true },
        ],
    },
    issued: { role: 3, title: "Certificate issued, other system informed", moves: [AGAIN] },
    rejected: { role: 2, title: "Rejected, with the decision on record", moves: [AGAIN] },
};

/** An application moves between three roles and always ends on record. */
export default function CertificateSteps() {
    const [at, setAt] = useState<StepName>("review");
    const [log, setLog] = useState(["Submitted"]);
    const buttons = useRef<HTMLDivElement>(null);
    const moved = useRef(false);
    const step = STEPS[at];

    // The pressed button is gone after a move, so focus goes to the new main one.
    useEffect(() => {
        if (!moved.current) return;
        moved.current = false;
        (buttons.current?.lastElementChild as HTMLElement | null)?.focus({ preventScroll: true });
    }, [log]);

    return (
        <>
            <ol className="wm-ro">
                {ROLES.map((role, i) => (
                    <li key={role} className={i < step.role ? "past" : undefined} aria-current={i === step.role ? "step" : undefined}>
                        {role}
                    </li>
                ))}
            </ol>
            <div className="wm-mid">
                <p className="wm-big" role="status">
                    {step.title}
                </p>
                <div ref={buttons} className="wm-row">
                    {step.moves.map((move) => (
                        <button
                            key={`${at} ${move.label}`}
                            type="button"
                            className={move.main ? "wb go" : "wb"}
                            onClick={() => {
                                moved.current = true;
                                setAt(move.to);
                                setLog(move.log ? [...log, move.log] : []);
                            }}
                        >
                            {move.label}
                        </button>
                    ))}
                </div>
            </div>
            <p className="wm-tr">{log.join(", ") || "No history yet"}</p>
        </>
    );
}
