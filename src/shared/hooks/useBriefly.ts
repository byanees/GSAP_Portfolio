import { useCallback, useEffect, useRef, useState } from "react";
import { PROFILE } from "@/data/profile";

/** A label that says something else for a moment, then goes back. */
export function useBriefly(label: string, ms = 1800) {
    const [text, setText] = useState(label);
    const timer = useRef(0);
    useEffect(() => () => window.clearTimeout(timer.current), []);
    const say = useCallback(
        (next: string) => {
            setText(next);
            window.clearTimeout(timer.current);
            timer.current = window.setTimeout(() => setText(label), ms);
        },
        [label, ms],
    );
    return [text, say] as const;
}

/** Copies text and says how it went. */
export async function copyText(text: string) {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch {
        return false;
    }
}

/** A button label that copies the email address when pressed. */
export function useCopyEmail(label: string = PROFILE.email) {
    const [text, say] = useBriefly(label);
    const copy = async () => {
        const ok = await copyText(PROFILE.email);
        say(ok ? "Email copied" : "Copy failed");
        return ok;
    };
    return [text, copy] as const;
}
