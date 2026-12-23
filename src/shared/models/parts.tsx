import type { ReactNode } from "react";

export const Tick = () => (
    <svg className="wm-ok" viewBox="0 0 20 20" aria-hidden="true">
        <path d="m4 10.5 4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

/** The line that says what just happened: the news in bold, then the detail. */
export const Say = ({ strong, children }: { strong: string; children?: ReactNode }) => (
    <p className="wm-say" role="status">
        <b>{strong}</b> {children}
    </p>
);

/** Two or three buttons, one of them pressed. */
export function Choice({
    options,
    picked,
    onPick,
    ...group
}: {
    options: string[];
    picked: number;
    onPick: (i: number) => void;
    "aria-label"?: string;
    "aria-labelledby"?: string;
}) {
    return (
        <div className="wm-row" role="group" {...group}>
            {options.map((option, i) => (
                <button key={option} type="button" className="wb sel" aria-pressed={i === picked} onClick={() => onPick(i)}>
                    {option}
                </button>
            ))}
        </div>
    );
}
