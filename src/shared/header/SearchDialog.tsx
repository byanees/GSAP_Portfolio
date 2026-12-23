import { Fragment, type KeyboardEvent, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CloseIcon, SearchIcon } from "@/shared/elements/icons";
import { useCopyEmail } from "@/shared/hooks/useBriefly";
import PillDialog from "./PillDialog";
import { type Entry, search } from "./searchIndex";

const SKILLS = [".NET", "Angular", "Redis", "Docker", "Payments"];
const COPY_LABEL = "Copy email address";
const optionId = (i: number) => `search-option-${i}`;

function Preview({ entry }: { entry: Entry }) {
    const { outcome, line, words, group, title } = entry;
    return (
        <>
            {outcome ? (
                <>
                    <b className="sr-n">{outcome.value}</b>
                    <span>{outcome.label}</span>
                </>
            ) : (
                <b>{title}</b>
            )}
            {line ? <p>{line}</p> : null}
            {words && group !== "Actions" ? <p className="sr-k">{words.join(", ")}</p> : null}
        </>
    );
}

/** The box and its results. Mounted when the dialog opens, so it always starts empty. */
function SearchPanel({ onClose }: { onClose: () => void }) {
    const navigate = useNavigate();
    const input = useRef<HTMLInputElement>(null);
    const list = useRef<HTMLDivElement>(null);
    const [query, setQuery] = useState("");
    const [cursor, setCursor] = useState(0);
    const [copyLabel, copy] = useCopyEmail(COPY_LABEL);

    const typed = query.trim();
    const results = search(query);
    const current = results[cursor];

    useEffect(() => input.current?.focus(), []);

    const ask = (next: string) => {
        setQuery(next);
        setCursor(0);
        list.current?.scrollTo({ top: 0 });
    };

    const move = (by: number) => {
        const next = Math.max(0, Math.min(results.length - 1, cursor + by));
        setCursor(next);
        document.getElementById(optionId(next))?.scrollIntoView({ block: "nearest" });
    };

    const run = (entry: Entry | undefined) => {
        if (!entry) return;
        if (entry.copyEmail) {
            void copy();
            return;
        }
        onClose();
        if (entry.to) navigate(entry.to);
        else window.open(entry.href, "_blank", "noopener");
    };

    const onKeyDown = (e: KeyboardEvent) => {
        const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
        if (step) move(step);
        else if (e.key === "Enter") run(current);
        else return;
        e.preventDefault();
    };

    const status = copyLabel !== COPY_LABEL ? copyLabel : typed ? `${results.length} ${results.length === 1 ? "result" : "results"}` : "";

    return (
        <>
            <div className="nd-h">
                <SearchIcon />
                <label className="vh2" htmlFor="nv-q">
                    Search the site
                </label>
                <input
                    ref={input}
                    id="nv-q"
                    type="text"
                    role="combobox"
                    aria-expanded="true"
                    aria-controls="search-results"
                    aria-autocomplete="list"
                    aria-activedescendant={current ? optionId(cursor) : undefined}
                    placeholder="Search work, notes or a skill"
                    autoComplete="off"
                    spellCheck={false}
                    enterKeyHint="go"
                    value={query}
                    onChange={(e) => ask(e.target.value)}
                    onKeyDown={onKeyDown}
                />
                <button type="button" className="nd-x" onClick={onClose} aria-label="Close search">
                    <CloseIcon />
                </button>
            </div>
            <div className="sr-t" role="group" aria-label="Try a skill">
                {SKILLS.map((skill) => {
                    const on = skill.toLowerCase() === typed.toLowerCase();
                    return (
                        <button
                            key={skill}
                            type="button"
                            aria-pressed={on}
                            onClick={() => {
                                ask(on ? "" : skill);
                                input.current?.focus();
                            }}
                        >
                            {skill}
                        </button>
                    );
                })}
            </div>
            <div className="sr-b">
                <div ref={list} className="sr-l" id="search-results" role="listbox" aria-label="Results">
                    {results.map((entry, i) => (
                        <Fragment key={entry.id}>
                            {entry.group !== results[i - 1]?.group ? (
                                <p className="sr-g" role="presentation">
                                    {entry.group}
                                </p>
                            ) : null}
                            <div
                                className="sr-o"
                                id={optionId(i)}
                                role="option"
                                aria-selected={i === cursor}
                                onPointerMove={() => setCursor(i)}
                                onClick={() => run(entry)}
                            >
                                <b>{entry.copyEmail ? copyLabel : entry.title}</b>
                                {entry.hint ? <span>{entry.hint}</span> : null}
                            </div>
                        </Fragment>
                    ))}
                    {!results.length ? (
                        <p className="sr-no">
                            No match for <b>{typed}</b>. Try “redis”, “cv” or “pay”.
                        </p>
                    ) : null}
                </div>
                <aside className="sr-p" aria-hidden="true">
                    {current ? <Preview entry={current} /> : null}
                </aside>
            </div>
            <p className="vh2" role="status">
                {status}
            </p>
        </>
    );
}

export default function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
    return (
        <PillDialog open={open} onClose={onClose} className="srch" label="Search the site">
            {open ? <SearchPanel onClose={onClose} /> : null}
        </PillDialog>
    );
}
