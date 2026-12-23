import type { CSSProperties, ReactNode } from "react";
import { useBriefly } from "@/shared/hooks/useBriefly";

type ItemProps = { label: string; href: string; style?: CSSProperties; children?: (label: ReactNode) => ReactNode };

function ToCome({ label, style, children = (l) => l }: ItemProps) {
    const [text, say] = useBriefly(label);
    return (
        <button type="button" className="soon" style={style} aria-label={`${label}, link to come`} onClick={() => say("Link to come")}>
            {children(text)}
        </button>
    );
}

/** One profile elsewhere. Without an address yet, it is a button that says so. */
export function SocialLink(props: ItemProps) {
    const { label, href, style, children = (l) => l } = props;
    if (!href) return <ToCome {...props} />;
    return (
        <a href={href} target="_blank" rel="noopener noreferrer" style={style}>
            {children(label)}
        </a>
    );
}
