// Where a system diagram's boxes and wires go on its 1000 x 560 canvas.

import type { DiagramEdge, DiagramNode } from "@/data/diagrams";

const NODE_W = 180;
const NODE_H = 76;

export type Pt = { x: number; y: number };
export type Box = { x: number; y: number; w: number; h: number };

export const box = (n: DiagramNode): Box => ({ x: n.x, y: n.y, w: n.w ?? NODE_W, h: n.h ?? NODE_H });

/** Picks the facing sides of two boxes and returns the anchor points plus their outward normals. */
function anchors(a: Box, b: Box, axis?: "x" | "y") {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const horizontal = axis ? axis === "x" : Math.abs(dx) / ((a.w + b.w) / 2) >= Math.abs(dy) / ((a.h + b.h) / 2);
    if (horizontal) {
        const s = Math.sign(dx) || 1;
        return {
            horizontal,
            p0: { x: a.x + (s * a.w) / 2, y: a.y },
            p3: { x: b.x - (s * b.w) / 2, y: b.y },
            n0: { x: s, y: 0 },
        };
    }
    const s = Math.sign(dy) || 1;
    return {
        horizontal,
        p0: { x: a.x, y: a.y + (s * a.h) / 2 },
        p3: { x: b.x, y: b.y - (s * b.h) / 2 },
        n0: { x: 0, y: s },
    };
}

export type Curve = [Pt, Pt, Pt, Pt];

export function curvesFor(edge: DiagramEdge, a: Box, b: Box): Curve[] {
    if (edge.loop) {
        // Out of one node's bottom (or top), round underneath (or over), and back into the other.
        const s = edge.loop === "above" ? -1 : 1;
        const p0 = { x: a.x, y: a.y + (s * a.h) / 2 };
        const p3 = { x: b.x, y: b.y + (s * b.h) / 2 };
        const depth = s * (edge.bend ?? 130);
        return [[p0, { x: p0.x, y: p0.y + depth }, { x: p3.x, y: p3.y + depth }, p3]];
    }
    const { horizontal, p0, p3, n0 } = anchors(a, b, edge.axis);
    const dist = Math.hypot(p3.x - p0.x, p3.y - p0.y);
    const k = Math.max(36, dist * 0.42);
    const bend = edge.bend ?? 0;
    // Perpendicular to the direction of travel, for the bend.
    const perp = { x: -n0.y, y: n0.x };
    const fan = edge.fan ?? 1;
    const spread = (horizontal ? a.h : a.w) * 0.34;

    return Array.from({ length: fan }, (_, i) => {
        const t = fan === 1 ? 0 : i / (fan - 1) - 0.5;
        const off = { x: perp.x * t * spread * 2, y: perp.y * t * spread * 2 };
        const s = { x: p0.x + off.x, y: p0.y + off.y };
        const c1 = { x: s.x + n0.x * k + perp.x * bend, y: s.y + n0.y * k + perp.y * bend };
        const c2 = { x: p3.x - n0.x * k + perp.x * bend, y: p3.y - n0.y * k + perp.y * bend };
        return [s, c1, c2, p3];
    });
}

/** The curve as an SVG path. */
export const d = ([p0, c1, c2, p3]: Curve) =>
    `M${p0.x.toFixed(1)} ${p0.y.toFixed(1)} C${c1.x.toFixed(1)} ${c1.y.toFixed(1)} ${c2.x.toFixed(1)} ${c2.y.toFixed(1)} ${p3.x.toFixed(1)} ${p3.y.toFixed(1)}`;

export function midpoint([p0, c1, c2, p3]: Curve): Pt {
    // Cubic bezier at t = 0.5.
    return {
        x: 0.125 * p0.x + 0.375 * c1.x + 0.375 * c2.x + 0.125 * p3.x,
        y: 0.125 * p0.y + 0.375 * c1.y + 0.375 * c2.y + 0.125 * p3.y,
    };
}
