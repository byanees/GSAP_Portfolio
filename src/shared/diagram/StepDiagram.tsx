import { useRef } from "react";
import type { Diagram, DiagramNode } from "@/data/diagrams";
import { useMotion } from "@/shared/motion/scope";
import { box, curvesFor, d, midpoint } from "./geometry";
import { followSteps } from "./followSteps";

/** The drawings' labels are written with middle dots. Here they read as lists. */
const asList = (text: string) => text.replaceAll(" · ", ", ");
const asTitle = (text: string) => (text[0].toUpperCase() + text.slice(1)).replace(" · ", ": ");

function Part({ node, steps }: { node: DiagramNode; steps: number[] }) {
    const { x, y, w, h } = box(node);
    const left = x - w / 2;
    const top = y - h / 2;
    const look = ["nd", node.focus && "f", node.sub && "h"].filter(Boolean).join(" ");
    return (
        <g className={look} data-step={steps.join(" ")} data-box={`${left} ${top} ${w} ${h}`}>
            <rect x={left} y={top} width={w} height={h} rx={node.kind === "actor" ? h / 2 : 16} />
            <text className="nl" x={x} y={node.sub ? y - 3 : y + 6}>
                {node.label}
            </text>
            {node.sub ? (
                <text className="ns" x={x} y={y + 18}>
                    {asList(node.sub)}
                </text>
            ) : null}
        </g>
    );
}

/** The system on one side and its steps on the other. Complete without script;
 *  followSteps then walks through it. */
export default function StepDiagram({ diagram, className }: { diagram: Diagram; className: string }) {
    const root = useRef<HTMLDivElement>(null);
    useMotion(root, followSteps);

    const nodes = new Map(diagram.nodes.map((n) => [n.id, n]));
    const edges = diagram.edges.flatMap((edge) => {
        const from = nodes.get(edge.from);
        const to = nodes.get(edge.to);
        return from && to ? [{ edge, curves: curvesFor(edge, box(from), box(to)) }] : [];
    });
    const stepsOf = (id: string) =>
        [...new Set(diagram.edges.filter((e) => e.from === id || e.to === id).map((e) => e.step))].sort((a, b) => a - b);

    return (
        <div ref={root} className={className}>
            <div className="t-dg dark">
                <svg className="dg" viewBox="0 0 1000 560" role="img" aria-label={diagram.title}>
                    {diagram.zones?.map((z) => (
                        <g key={z.label}>
                            <rect className="z" x={z.x} y={z.y} width={z.w} height={z.h} rx="20" />
                            <text className="zt" x={z.x + 20} y={z.y + 30}>
                                {asTitle(z.label)}
                            </text>
                        </g>
                    ))}
                    {edges.map(({ edge, curves }, i) =>
                        curves.map((curve, j) => (
                            <path key={`${i}-${j}`} className={edge.dashed ? "w d" : "w"} data-step={edge.step} d={d(curve)} />
                        )),
                    )}
                    {diagram.nodes.map((node) => (
                        <Part key={node.id} node={node} steps={stepsOf(node.id)} />
                    ))}
                    {edges.map(({ edge, curves }, i) => {
                        if (!edge.label) return null;
                        const middle = curves[Math.floor(curves.length / 2)];
                        const flat = Math.abs(middle[3].x - middle[0].x) >= Math.abs(middle[3].y - middle[0].y);
                        // Several lines side by side: the label goes over the top one.
                        const curve = curves.length > 1 && flat ? curves.reduce((a, b) => (midpoint(b).y < midpoint(a).y ? b : a)) : middle;
                        const at = midpoint(curve);
                        let dy = flat ? -14 : 5;
                        if (edge.loop) dy = edge.loop === "above" ? -12 : 22;
                        if (edge.labelBelow) dy = 26;
                        return (
                            <text
                                key={i}
                                className="wl"
                                data-step={edge.step}
                                x={Math.round(at.x + (flat ? 0 : 14))}
                                y={Math.round(at.y + dy)}
                                textAnchor={flat ? "middle" : "start"}
                            >
                                {edge.label}
                            </text>
                        );
                    })}
                    {diagram.notes?.map((note) => (
                        <text key={note.text} className="wn" data-step={note.step ?? 0} x={note.x} y={note.y} textAnchor="middle">
                            {asList(note.text)}
                        </text>
                    ))}
                    <g className="pk" />
                </svg>
            </div>
            <ol className="t-steps">
                {diagram.steps.map((step, i) => (
                    <li key={step}>
                        <button type="button" aria-pressed={i === 0}>
                            {step}
                        </button>
                    </li>
                ))}
            </ol>
        </div>
    );
}
