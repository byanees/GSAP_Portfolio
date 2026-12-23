import { type RefObject, useEffect } from "react";

/**
 * Everything a hand-written animation starts (listeners, frames, timers,
 * observers), held in one place so leaving the page stops all of it. React's
 * strict mode mounts twice in development, so a mount must also survive being
 * undone and run again.
 */
export class Scope {
    private readonly abort = new AbortController();
    private readonly cleanups = new Set<() => void>();
    /** The visitor asked for less motion. */
    readonly calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    get ended() {
        return this.abort.signal.aborted;
    }

    on<K extends keyof WindowEventMap>(
        target: Window,
        type: K,
        fn: (e: WindowEventMap[K]) => void,
        options?: AddEventListenerOptions,
    ): void;
    on<K extends keyof HTMLElementEventMap>(
        target: Element,
        type: K,
        fn: (e: HTMLElementEventMap[K]) => void,
        options?: AddEventListenerOptions,
    ): void;
    on(target: EventTarget, type: string, fn: (e: never) => void, options: AddEventListenerOptions = {}) {
        target.addEventListener(type, fn as EventListener, { ...options, signal: this.abort.signal });
    }

    /** requestAnimationFrame that never fires after the end. `now` is
     *  performance.now(), since a frame's own timestamp can run behind it. */
    frame(fn: (now: number) => void) {
        const id = requestAnimationFrame(() => {
            this.cleanups.delete(stop);
            fn(performance.now());
        });
        const stop = () => cancelAnimationFrame(id);
        this.cleanups.add(stop);
        return id;
    }

    wait(fn: () => void, ms: number) {
        const id = window.setTimeout(() => {
            this.cleanups.delete(stop);
            fn();
        }, ms);
        const stop = () => window.clearTimeout(id);
        this.cleanups.add(stop);
        return id;
    }

    every(fn: () => void, ms: number) {
        const id = window.setInterval(fn, ms);
        this.cleanups.add(() => window.clearInterval(id));
    }

    /** Runs once, the first time `share` of the element is on screen. */
    seen(el: Element, fn: () => void, share = 0.3) {
        const io = new IntersectionObserver(
            (entries) => {
                if (!entries.some((e) => e.isIntersecting)) return;
                io.disconnect();
                fn();
            },
            { threshold: share },
        );
        io.observe(el);
        this.cleanups.add(() => io.disconnect());
    }

    /** Runs each time the element comes on or goes off screen. */
    visible(el: Element, fn: (visible: boolean) => void, share = 0, rootMargin = "0px") {
        let was: boolean | undefined;
        const io = new IntersectionObserver(
            (entries) => {
                const now = entries[entries.length - 1].isIntersecting;
                if (now !== was) fn((was = now));
            },
            { threshold: share, rootMargin },
        );
        io.observe(el);
        this.cleanups.add(() => io.disconnect());
    }

    resized(el: Element, fn: () => void) {
        const ro = new ResizeObserver(fn);
        ro.observe(el);
        this.cleanups.add(() => ro.disconnect());
    }

    /** For anything the scope has no method for. */
    onEnd(stop: () => void) {
        this.cleanups.add(stop);
    }

    end() {
        this.abort.abort();
        this.cleanups.forEach((stop) => stop());
        this.cleanups.clear();
    }
}

/** Runs `mount` once the element is on the page and undoes it on the way out.
 *  `mount` must be declared outside the component, so it never changes. */
export function useMotion<T extends Element>(ref: RefObject<T | null>, mount: (root: T, scope: Scope) => void) {
    useEffect(() => {
        const root = ref.current;
        if (!root) return;
        const scope = new Scope();
        mount(root, scope);
        return () => scope.end();
    }, [ref, mount]);
}

export const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));
