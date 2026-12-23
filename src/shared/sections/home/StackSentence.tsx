import { useState } from "react";
import { ABOUT } from "@/data/pages/about";
import { STACK as COPY } from "@/data/pages/site";
import { STACK_LAYERS } from "@/data/profile";
import { TOOL_ICONS, type ToolIcon, type ToolIconKey } from "@/shared/sections/dev/toolIcons";

const TOOLS: ToolIconKey[] = ABOUT.ticker.tools;

/** Which layer of the sentence each logo in the bar belongs to. */
const LAYER_OF: Partial<Record<ToolIconKey, string>> = {
    dotnet: "services",
    angular: "interface",
    react: "interface",
    typescript: "interface",
    nextjs: "interface",
    nodejs: "services",
    nestjs: "services",
    postgresql: "data",
    sqlserver: "data",
    redis: "data",
    mongodb: "data",
    rabbitmq: "data",
    docker: "platform",
    kubernetes: "platform",
    aws: "platform",
    githubactions: "delivery",
    nginx: "platform",
};

/** The stack as one sentence. Press a tool to light up its layer in the bar and
 *  see the rest of that layer. */
export default function StackSentence() {
    const [picked, setPicked] = useState(0);
    const [paused, setPaused] = useState(false);
    const layer = STACK_LAYERS[picked];

    const tools = (copy: boolean) => (
        <ul aria-hidden={copy || undefined}>
            {TOOLS.map((key) => {
                const icon: ToolIcon = TOOL_ICONS[key];
                return (
                    <li key={key} className={LAYER_OF[key] === layer.key ? "lit" : undefined}>
                        <svg viewBox={icon.viewBox} aria-hidden="true">
                            <use href={`#tool-${key}`} />
                        </svg>
                        {icon.label}
                    </li>
                );
            })}
        </ul>
    );

    return (
        <section className="stk" id="stack">
            <div className="in">
                <h2 className="h2">{COPY.title}</h2>
                <p className="big">
                    {STACK_LAYERS.map((l, i) => (
                        <span key={l.key}>
                            {l.lead}{" "}
                            <button type="button" aria-pressed={i === picked} onClick={() => setPicked(i)}>
                                {l.featured[0]}
                            </button>{" "}
                            and{" "}
                            <button type="button" aria-pressed={i === picked} onClick={() => setPicked(i)}>
                                {l.featured[1]}
                            </button>
                            {l.after}{" "}
                        </span>
                    ))}
                </p>
            </div>
            {/* Each mark is written once; both copies of the bar point at it. */}
            <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
                {TOOLS.map((key) => {
                    const icon: ToolIcon = TOOL_ICONS[key];
                    return (
                        <symbol key={key} id={`tool-${key}`} viewBox={icon.viewBox}>
                            <path d={icon.d} fillRule={icon.fillRule} fill="currentColor" />
                        </symbol>
                    );
                })}
            </svg>
            <div className={paused ? "bar held" : "bar"} role="group" aria-label={COPY.bar}>
                <div className="track">
                    {tools(false)}
                    {tools(true)}
                </div>
                <button type="button" id="hold" aria-pressed={paused} onClick={() => setPaused((p) => !p)}>
                    {paused ? "Play" : "Pause"}
                </button>
            </div>
            <div className="in">
                <div className="lay2">
                    <div>
                        <h3>{layer.name}</h3>
                        <p>{layer.role}</p>
                    </div>
                    <div className="tags">
                        {layer.items.map((item) => (
                            <span key={item}>{item}</span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
