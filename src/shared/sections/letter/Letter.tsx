import { type FormEvent, useRef, useState } from "react";
import { CONTACT } from "@/data/pages/contact";
import { LETTER as COPY } from "@/data/pages/site";
import { SendIcon } from "@/shared/elements/icons";
import { PillLabel } from "@/shared/elements/PillLink";

type FieldName = "name" | "email" | "message";
const CHECKED: FieldName[] = ["name", "email", "message"];
const EMPTY = { name: "", company: "", email: "", message: "" };
type Values = typeof EMPTY;

/** The same checks as api/contact.ts, so a mistake is pointed out in its own
 *  field instead of coming back from the server. */
const isFine: Record<FieldName, (value: string) => boolean> = {
    name: (v) => v.trim().length > 0,
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
    message: (v) => v.trim().length >= 10,
};

type Sending = "idle" | "sending" | "invalid" | "sent" | "failed" | "offline";

/** The contact form, written as a letter with blanks. `onSent` runs the tiles
 *  round the frame. */
export default function Letter({ onSent }: { onSent: () => void }) {
    const form = useRef<HTMLFormElement>(null);
    /** The send button is being pressed. The field left behind is not marked
     *  then: its hint would push the button away before the click lands. */
    const pressing = useRef(false);
    const [values, setValues] = useState<Values>(EMPTY);
    const [topics, setTopics] = useState<string[]>([]);
    const [wrong, setWrong] = useState<FieldName[]>([]);
    const [status, setStatus] = useState<Sending>("idle");
    /** Hidden from people. Bots fill it in, and the server drops what they send. */
    const [website, setWebsite] = useState("");
    const { letter } = CONTACT;
    const busy = status === "sending";

    const change = (name: keyof Values, value: string) => {
        setValues((v) => ({ ...v, [name]: value }));
        // Once a field is marked, it clears the moment it is right.
        setWrong((w) => w.filter((n) => n !== name || !isFine[n](value)));
    };
    const check = (name: FieldName) => {
        if (pressing.current) return;
        if (values[name] && !isFine[name](values[name])) setWrong((w) => [...new Set([...w, name])]);
    };
    const field = (name: keyof Values) => {
        const checked = CHECKED.find((n) => n === name);
        const bad = checked !== undefined && wrong.includes(checked);
        return {
            name,
            value: values[name],
            className: bad ? "bad" : undefined,
            "aria-invalid": bad || undefined,
            "aria-describedby": bad ? `letter-${name}-hint` : undefined,
            onFocus: () => {
                pressing.current = false;
            },
            onChange: (e: { target: { value: string } }) => change(name, e.target.value),
            onBlur: () => checked && check(checked),
        };
    };
    const hint = (name: FieldName) => (
        <span className={wrong.includes(name) ? "err on" : "err"} id={`letter-${name}-hint`}>
            {COPY.hints[name]}
        </span>
    );

    const send = async (e: FormEvent) => {
        e.preventDefault();
        pressing.current = false;
        if (busy) return;
        const bad = CHECKED.filter((name) => !isFine[name](values[name]));
        setWrong(bad);
        if (bad.length) {
            setStatus("invalid");
            form.current?.querySelector<HTMLElement>(`[name="${bad[0]}"]`)?.focus();
            return;
        }
        setStatus("sending");
        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: values.name.trim(),
                    company: values.company.trim(),
                    email: values.email.trim(),
                    message: values.message.trim(),
                    topics,
                    website,
                }),
            });
            const answer: { ok?: boolean } = await res.json().catch(() => ({}));
            if (!res.ok || !answer.ok) {
                setStatus("failed");
                return;
            }
        } catch {
            setStatus("offline");
            return;
        }
        setStatus("sent");
        setValues(EMPTY);
        setTopics([]);
        onSent();
    };

    return (
        <form ref={form} className="letter" onSubmit={send} noValidate>
            <label className="ln">
                <span>{letter.greeting}</span>
                <input {...field("name")} type="text" autoComplete="name" maxLength={100} placeholder={letter.placeholders.name} />
            </label>
            {hint("name")}
            <label className="ln">
                <span>{letter.company}</span>
                <input
                    {...field("company")}
                    type="text"
                    autoComplete="organization"
                    maxLength={100}
                    placeholder={letter.placeholders.company}
                />
            </label>
            <p className="ab" id="letter-topics">
                {letter.topic}
            </p>
            <div className="pickt" role="group" aria-labelledby="letter-topics">
                {CONTACT.topics.map((topic) => {
                    const on = topics.includes(topic);
                    return (
                        <button
                            key={topic}
                            type="button"
                            aria-pressed={on}
                            onClick={() => setTopics(on ? topics.filter((t) => t !== topic) : [...topics, topic])}
                        >
                            {topic}
                        </button>
                    );
                })}
            </div>
            <label className="ln">
                <span>{letter.email}</span>
                <input
                    {...field("email")}
                    type="email"
                    autoComplete="email"
                    spellCheck={false}
                    maxLength={254}
                    placeholder={letter.placeholders.email}
                />
            </label>
            {hint("email")}
            <label className="ab" htmlFor="letter-message">
                {letter.message}
            </label>
            <textarea {...field("message")} id="letter-message" maxLength={5000} placeholder={letter.placeholders.message} />
            {hint("message")}
            {/* Off screen rather than hidden, which some bots skip. */}
            <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                style={{ position: "absolute", left: -9999, width: 1, height: 1, opacity: 0 }}
            />
            <div className="sendr">
                {/* aria-disabled, not disabled: focus stays on the button while it sends. */}
                <button
                    className="btn b1"
                    type="submit"
                    aria-disabled={busy || undefined}
                    onPointerDown={() => {
                        pressing.current = true;
                    }}
                >
                    <PillLabel>{busy ? COPY.status.sending : CONTACT.submit}</PillLabel>
                    <span className="chip">
                        <SendIcon />
                    </span>
                </button>
                <p role="status">{busy ? "" : COPY.status[status]}</p>
            </div>
        </form>
    );
}
