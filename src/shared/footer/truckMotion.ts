import { clamp, type Scope } from "@/shared/motion/scope";

/* The first time the footer is reached, the truck drives in from the right.
   Then it stays in place and keeps driving: the road and the hills roll past,
   the tires turn with the road, and everything that hangs from the truck swings
   by its own weight. The button is a brake. */

/** Road speed once it has arrived, in pixels a second. */
const CRUISE = 150;
const BRAKE = 360;
/** Width of one tile of the hills, and of one dash and gap on the road. */
const HILLS = 1440;
const DASH = 104;

type Hanging = {
    el: SVGGElement;
    /** How fast it swings: short ones are quicker. */
    rate: number;
    angle: number;
    velocity: number;
    phase: number;
    /** Part of the tall drawing, shown up to 1000px. */
    tall: boolean;
};

export function driveTruck(footer: HTMLElement, scope: Scope) {
    const one = <T extends Element>(selector: string) => footer.querySelector<T>(selector)!;
    const yard = one<HTMLElement>(".yard");
    const truck = one<HTMLElement>(".tside");
    const body = one<HTMLElement>(".bodyw");
    const hills = one<HTMLElement>(".hills");
    const dashes = one<HTMLElement>(".road i");
    const brake = one<HTMLButtonElement>("#brake");
    const wheels = [...footer.querySelectorAll<HTMLElement>(".wh")];

    if (scope.calm) {
        brake.hidden = true;
        return;
    }

    const hanging: Hanging[] = [...footer.querySelectorAll<SVGGElement>(".ch")].map((el, i) => ({
        el,
        rate: Math.sqrt(26 / Number(el.dataset.l)),
        angle: 0,
        velocity: 0,
        phase: i * 1.7,
        tall: el.closest(".ht") !== null,
    }));

    let reached = false;
    let onScreen = false;
    let running = false;
    let driving = true;

    let startedAt = 0;
    let last = 0;
    /** Seconds the arrival takes, and how far away it starts. */
    let duration = 0;
    let from = yard.clientWidth + 40;
    let road = 0;
    let roll = 0;
    let speed = 0;
    let lastVelocity = 0;
    /** The body's pitch, and the truck's shift on its springs. */
    let lean = 0;
    let leanVelocity = 0;
    let shift = 0;
    let shiftVelocity = 0;

    truck.style.transform = `translateX(${from}px)`;

    const tick = (now: number) => {
        if (!onScreen || !reached) {
            running = false;
            return;
        }
        const dt = clamp((now - last) / 1000, 0.004, 0.034);
        last = now;
        if (!startedAt) {
            startedAt = now;
            duration = 2.2 + Math.min(0.9, from * 0.0007);
            lastVelocity = (from * 2.4) / duration;
        }

        // The arrival: the distance left falls to nothing while the ground
        // picks up the same speed.
        const k = Math.min(1, (now - startedAt) / 1000 / duration);
        const arrived = k >= 1;
        const x = from * Math.pow(1 - k, 2.4);
        const own = arrived ? 0 : ((from * 2.4) / duration) * Math.pow(1 - k, 1.4);
        const goal = driving ? CRUISE * Math.min(1, k * k * 1.1) : 0;
        if (driving || !arrived) speed += (goal - speed) * Math.min(1, dt * 1.6);
        else speed = Math.max(0, speed - BRAKE * dt);
        const velocity = own + speed;
        const push = (velocity - lastVelocity) / dt;
        lastVelocity = velocity;
        road += speed * dt;
        // The brake locks the wheels, so the last stretch is a skid.
        if (driving || !arrived) roll -= ((velocity * dt) / (wheels[0].clientWidth / 2 || 1)) * 57.2958;

        // Weight: braking throws the truck forward on its springs, pulling away
        // sits it back.
        const small = window.innerWidth <= 1000;
        shiftVelocity += (-shift * 95 - shiftVelocity * 7.5 + (arrived ? push * 7 * (small ? 0.35 : 1) : 0)) * dt;
        shift += shiftVelocity * dt;
        const at = x + shift;
        truck.style.transform = Math.abs(at) > 0.05 ? `translateX(${at.toFixed(1)}px)` : "";
        for (const w of wheels) w.style.transform = `rotate(${(roll % 360).toFixed(1)}deg)`;
        hills.style.transform = `translateX(${(((road * 0.22) % HILLS) - HILLS).toFixed(1)}px)`;
        dashes.style.transform = `translateX(${((road % DASH) - DASH).toFixed(1)}px)`;

        // The body pitches when the speed changes, and hums over the road.
        const pitch = arrived ? clamp(push * 0.118, -60, 60) : clamp(push * 0.012, -9, 9);
        leanVelocity += (-lean * 70 - leanVelocity * (arrived ? 4.6 : 7) + pitch) * dt;
        lean += leanVelocity * dt;
        const hum = Math.min(1, velocity / CRUISE);
        const bounce = (Math.sin(now * 0.021) * 0.7 + Math.sin(now * 0.0083) * 0.9) * hum;
        body.style.transform = `translateY(${bounce.toFixed(2)}px) rotate(${(lean * 3).toFixed(3)}deg)`;

        // Each string: gravity pulls it down, the wind and every change of speed
        // push it. A minus angle trails behind the truck.
        const wind = clamp(push * (arrived ? 0.13 : 0.035), -46, 46) + Math.min(2.2, velocity / CRUISE) * 3.4;
        let settled = true;
        for (const h of hanging) {
            if (h.tall !== small) continue;
            const gust = (Math.sin(now * 0.0052 * h.rate + h.phase) * 2.6 + Math.sin(now * 0.0127 + h.phase * 2.3) * 1.3) * hum;
            const pull = 46 * h.rate * h.rate;
            h.velocity += (-(h.angle + wind + gust) * pull - h.velocity * 3.1) * dt;
            h.angle = clamp(h.angle + h.velocity * dt, -52, 52);
            h.el.setAttribute("transform", `rotate(${h.angle.toFixed(2)})`);
            if (Math.abs(h.angle) + Math.abs(h.velocity) > 0.25) settled = false;
        }

        const still =
            arrived &&
            !driving &&
            speed <= 0.4 &&
            Math.abs(lean) + Math.abs(leanVelocity) <= 0.002 &&
            Math.abs(shift) + Math.abs(shiftVelocity) <= 0.05 &&
            settled;
        if (still) running = false;
        else scope.frame(tick);
    };

    const go = () => {
        if (running || !reached || !onScreen) return;
        running = true;
        last = performance.now();
        scope.frame(tick);
    };

    /** Dust off the locked tires, or a puff from the back as it pulls away. */
    const puff = (x: number, count: number, direction: 1 | -1) => {
        for (let i = 0; i < count; i++) {
            const dust = document.createElement("i");
            dust.className = "puff";
            dust.style.cssText = `left:${x}px;--dx:${direction * (30 + i * 26)}px;--dy:${-(8 + (i % 3) * 13)}px;--s:${(1.5 + (i % 3) * 0.6).toFixed(1)};animation-delay:${i * 55}ms`;
            dust.onanimationend = () => dust.remove();
            truck.append(dust);
        }
    };

    scope.on(brake, "click", () => {
        driving = !driving;
        if (startedAt) {
            if (driving) puff(truck.clientWidth * 0.985, 4, 1);
            else for (const w of wheels) puff(w.offsetLeft + w.offsetWidth * 0.8, 6, 1);
        }
        brake.setAttribute("aria-pressed", String(!driving));
        brake.textContent = driving ? "Stop the truck" : "Drive on";
        go();
    });

    scope.seen(
        yard,
        () => {
            reached = true;
            from = yard.clientWidth + 40;
            go();
        },
        0.45,
    );
    scope.visible(yard, (visible) => {
        onScreen = visible;
        go();
    });
}
