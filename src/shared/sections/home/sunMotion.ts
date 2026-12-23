import { clamp, type Scope } from "@/shared/motion/scope";
import { PROFILE } from "@/data/profile";

const DAY = 1440;
const SUNRISE = 360;
const SUNSET = 1080;
/** Minutes the light takes to change, either side of sunrise and sunset. */
const DUSK = 45;

const cityTime = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    timeZone: PROFILE.timezoneId,
});

/** Minutes since midnight in Islamabad. */
function cityMinutes() {
    const [h, m] = cityTime.format(new Date()).split(":");
    return Number(h) * 60 + Number(m);
}

function clock(minutes: number) {
    const m = Math.round(minutes) % DAY;
    const h = Math.floor(m / 60);
    return `${h % 12 || 12}:${String(m % 60).padStart(2, "0")} ${h < 12 ? "am" : "pm"}`;
}

/** 0 at noon, 1 at midnight, and in between around sunrise and sunset. */
function nightAt(t: number) {
    if (t >= SUNRISE && t < SUNSET) return Math.max(0, 1 - (t - SUNRISE) / DUSK, 1 - (SUNSET - t) / DUSK) * 0.5;
    const sinceSunset = (t - SUNSET + DAY) % DAY;
    const untilSunrise = (SUNRISE - t + DAY) % DAY;
    return Math.min(1, 0.5 + (Math.min(sinceSunset, untilSunrise) / DUSK) * 0.5);
}

/** The nav floats over the page. Each line of the hero is gone before it would
 *  slide under the pill, so no cut letters show around it. */
function fadeUnderNav(sky: HTMLElement, scope: Scope) {
    const pill = document.querySelector(".pill");
    if (!pill) return;
    const lines = sky.querySelectorAll<HTMLElement>(".name span, .time");
    let queued = false;
    const fade = () => {
        queued = false;
        const edge = pill.getBoundingClientRect().bottom;
        for (const line of lines) {
            const gap = line.getBoundingClientRect().top - edge;
            line.style.opacity = String(clamp((gap + 4) / 20, 0, 1));
        }
    };
    const queue = () => {
        if (queued) return;
        queued = true;
        scope.frame(fade);
    };
    scope.on(window, "scroll", queue, { passive: true });
    scope.resized(sky, queue);
    fade();
}

/** The sun sits where it is over Islamabad right now. Dragging it (or the moon,
 *  after 6 pm) changes the light on the photo; let go and it returns. */
export function dragTheSun(sky: HTMLElement, scope: Scope) {
    const one = <T extends Element>(selector: string) => sky.querySelector<T>(selector)!;
    const sun = one<HTMLButtonElement>(".sun");
    const arc = one<SVGPathElement>(".arc path");
    const nightLayers = [...sky.querySelectorAll<HTMLElement>(".night")];
    const dayCut = one<HTMLElement>(".day-cut");
    const time = one<HTMLElement>(".time strong");
    const hint = one<HTMLElement>(".time span");

    let t = cityMinutes();
    let held = false;
    /** Away from the real time: being dragged, or on its way back. */
    let away = false;
    let returning = 0;
    let lastX = 0;

    const isDay = () => t >= SUNRISE && t < SUNSET;

    /** The arc the sun travels: left end, right end, horizon, height. */
    const path = () => {
        const w = sky.clientWidth;
        const h = sky.clientHeight;
        // Set by the stylesheet when the name stands above the photo.
        const stacked = getComputedStyle(sky).getPropertyValue("--stack") !== "";
        if (stacked) {
            // A low arch between the time and his hair, so it never crosses the words.
            const r = sun.offsetWidth / 2;
            const words = time.parentElement!;
            const rise = h * 0.085;
            const top = words.offsetTop + words.offsetHeight + 10 + r;
            return { left: r + 12, right: w - r - 12, base: top + rise, height: rise };
        }
        return { left: h * 0.68, right: w - 60, base: h * 0.52, height: h * 0.39 };
    };

    const place = () => {
        const { left, right, base, height } = path();
        // One arc per half day: 6 am to 6 pm carries the sun, the rest the moon.
        const share = ((t + SUNSET) % (DAY / 2)) / (DAY / 2);
        const angle = Math.PI * (1 - share);
        const radius = (right - left) / 2;
        const x = (left + right) / 2 + Math.cos(angle) * radius;
        const y = base - Math.sin(angle) * height;
        sun.style.transform = `translate(${x}px, ${y}px)`;
        arc.setAttribute("d", `M${left} ${base}A${radius} ${height} 0 0 1 ${right} ${base}`);

        const night = nightAt(t);
        for (const layer of nightLayers) layer.style.opacity = String(night);
        dayCut.style.opacity = night > 0.98 ? "0" : "1";
        sky.style.color = night > 0.5 ? "#fefefe" : "#0f0f0f";
        sun.style.background = isDay() ? "" : "rgba(254, 254, 254, .38)";

        time.textContent = `${clock(t)} in ${PROFILE.city}`;
        sun.setAttribute("aria-valuenow", String(Math.round(t)));
        sun.setAttribute("aria-valuetext", clock(t));
    };

    const tell = () => {
        if (away) hint.textContent = "Let go and it returns to the time there now.";
        else hint.textContent = isDay() ? "Drag the sun to see it by night." : "Drag the moon to see it by day.";
    };

    const goHome = () => {
        const from = t;
        const way = ((cityMinutes() - from + DAY * 1.5) % DAY) - DAY / 2;
        const start = performance.now();
        const step = (now: number) => {
            if (held) return;
            const p = scope.calm ? 1 : Math.min(1, (now - start) / 1100);
            t = (from + way * (1 - Math.pow(1 - p, 4)) + DAY) % DAY;
            place();
            if (p < 1) {
                scope.frame(step);
                return;
            }
            away = false;
            tell();
        };
        scope.frame(step);
    };

    const returnIn = (ms: number) => {
        window.clearTimeout(returning);
        returning = scope.wait(goHome, ms);
    };

    scope.on(sun, "pointerdown", (e) => {
        held = away = true;
        window.clearTimeout(returning);
        sun.setPointerCapture(e.pointerId);
        lastX = e.clientX;
        tell();
    });
    scope.on(sun, "pointermove", (e) => {
        if (!held) return;
        const { left, right } = path();
        t = (t + ((e.clientX - lastX) / (right - left)) * (DAY / 2) + DAY) % DAY;
        lastX = e.clientX;
        place();
    });
    const letGo = () => {
        if (!held) return;
        held = false;
        returnIn(1400);
    };
    scope.on(sun, "pointerup", letGo);
    scope.on(sun, "pointercancel", letGo);
    scope.on(sun, "keydown", (e) => {
        const step = { ArrowRight: 20, ArrowUp: 20, ArrowLeft: -20, ArrowDown: -20 }[e.key];
        if (!step) return;
        e.preventDefault();
        away = true;
        t = (t + step + DAY) % DAY;
        place();
        tell();
        returnIn(2500);
    });

    fadeUnderNav(sky, scope);
    scope.resized(sky, place);
    place();
    tell();
    scope.every(() => {
        if (held || away) return;
        t = cityMinutes();
        place();
        tell();
    }, 30_000);
}
