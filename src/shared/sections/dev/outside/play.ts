import { useEffect, type RefObject } from "react";

export const prefersStill = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

/** Runs `play` once, the first time most of the element is on screen. */
export function usePlayWhenSeen(ref: RefObject<HTMLElement | null>, play: () => void, delay = 300) {
    useEffect(() => {
        const el = ref.current;
        if (!el || prefersStill() || !("IntersectionObserver" in window)) return;
        let timer = 0;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) return;
                observer.disconnect();
                timer = window.setTimeout(play, delay);
            },
            { threshold: 0.6 },
        );
        observer.observe(el);
        return () => {
            observer.disconnect();
            window.clearTimeout(timer);
        };
    }, [ref, play, delay]);
}

/** Plays the element's CSS scene for `ms`. A scene already running is left to finish. */
export function playClass(el: HTMLElement | null, ms: number) {
    if (!el || prefersStill() || el.classList.contains("is-playing")) return;
    el.classList.add("is-playing");
    window.setTimeout(() => el.classList.remove("is-playing"), ms);
}
