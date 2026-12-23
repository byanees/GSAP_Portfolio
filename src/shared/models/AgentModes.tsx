import { useId, useState } from "react";
import { Choice, Tick } from "./parts";

const MODES = [
    {
        input: "Prod bug",
        name: "L3 mode",
        steps: [
            "Reads the work item and every comment",
            "Reproduces it on a test host",
            "Writes the smallest fix it can",
            "Opens a PR to the release branch",
        ],
    },
    {
        input: "User story",
        name: "Feature mode",
        steps: ["Runs a gap analysis before any code", "Writes the feature", "Opens a PR to develop"],
    },
    {
        input: "Teams message",
        name: "Triage mode",
        steps: ["Finds the root cause", "Drafts a bug work item", "Hands off to L3 once I confirm"],
    },
];

/** The work item picks the agent mode. */
export default function AgentModes() {
    const question = useId();
    const [picked, setPicked] = useState(0);
    /** The steps come in one by one after a press, not on the first paint. */
    const [pressed, setPressed] = useState(false);
    const mode = MODES[picked];
    return (
        <>
            <p className="wm-q" id={question}>
                What came in?
            </p>
            <Choice
                aria-labelledby={question}
                options={MODES.map((m) => m.input)}
                picked={picked}
                onPick={(i) => {
                    setPicked(i);
                    setPressed(true);
                }}
            />
            <div className="wm-mid sp">
                <p className="wm-big">{mode.name}</p>
                <ol className="wm-st" aria-live="polite">
                    {mode.steps.map((step, i) => (
                        <li
                            key={step}
                            className={pressed ? "in" : undefined}
                            style={pressed ? { animationDelay: `${i * 0.14}s` } : undefined}
                        >
                            <Tick />
                            {step}
                        </li>
                    ))}
                </ol>
            </div>
            <div className="wm-me">
                <p>Stays with me</p>
                <ul>
                    <li>Merge</li>
                    <li>Migration</li>
                    <li>Database write</li>
                </ul>
            </div>
        </>
    );
}
