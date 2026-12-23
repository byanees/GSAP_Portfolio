import type { ReactNode } from "react";
import type { Post } from "@/data/posts";

const TEAL = "#00d4aa";
const GREY = "#8a8a8a";

type Draw = (ink: string, soft: string) => ReactNode;

/** Eleven loads of a dashboard. Only three of them reach the other system. */
const cacheHits: Draw = (ink) =>
    Array.from({ length: 11 }, (_, i) => {
        const miss = [0, 5, 9].includes(i);
        return <path key={i} d={`M${18 + i * 18} ${miss ? 26 : 58}V84`} stroke={miss ? TEAL : ink} strokeWidth="6" />;
    });

/** Tag, length, value, three times over. */
const payload: Draw = (ink, soft) =>
    [
        [14, 22, 30],
        [114, 22, 28],
        [14, 60, 128],
    ].map(([x, y, value]) => (
        <g key={`${x} ${y}`}>
            <rect x={x} y={y} width="24" height="28" rx="5" fill={ink} />
            <rect x={x + 28} y={y} width="24" height="28" rx="5" fill={TEAL} />
            <rect x={x + 56} y={y} width={value} height="28" rx="5" fill={soft} />
        </g>
    ));

/** Six columns sent, two in hand, two waiting. */
const chunks: Draw = (ink, soft) =>
    Array.from({ length: 40 }, (_, i) => {
        const column = i % 10;
        const row = Math.floor(i / 10);
        const fill = column < 6 ? ink : column < 8 && row < 3 ? TEAL : soft;
        return <rect key={i} x={16 + column * 18} y={20 + row * 18} width="13" height="13" rx="3.5" fill={fill} />;
    });

const paidOnce: Draw = (ink) => (
    <>
        <circle cx="66" cy="55" r="33" fill={TEAL} />
        <path d="m51 55 11 11 20-22" stroke={ink} strokeWidth="6" />
        <circle cx="148" cy="55" r="31" stroke={GREY} strokeWidth="4" />
        <path d="m137 44 22 22m0-22-22 22" stroke={GREY} strokeWidth="6" />
    </>
);

const sameImage: Draw = (ink) => (
    <>
        <rect x="20" y="26" width="66" height="58" rx="14" stroke={ink} strokeWidth="5" />
        <path d="M96 55h20m-8-8 8 8-8 8" stroke={ink} strokeWidth="5" />
        <rect x="126" y="26" width="66" height="58" rx="14" fill={ink} stroke={ink} strokeWidth="5" />
        <circle cx="53" cy="55" r="9" fill={TEAL} />
        <circle cx="159" cy="55" r="9" fill={TEAL} />
    </>
);

const flatConnections: Draw = (ink) => (
    <>
        <path d="M14 42H196" stroke={GREY} strokeWidth="3" strokeDasharray="2 9" />
        <path d="M14 84C70 84 70 18 105 18S146 84 196 84" stroke={ink} strokeWidth="6" />
        <path d="M14 98H196" stroke={TEAL} strokeWidth="6" />
    </>
);

const GLYPHS: Partial<Record<Post["model"], Draw>> = {
    dashboards: cacheHits,
    rtp: paidOnce,
    promote: sameImage,
    redis: flatConnections,
    tlv: payload,
    scheduler: chunks,
};

/** What a note is about, in one small picture. */
export default function NoteGlyph({ post, onBlack = false }: { post: Post; onBlack?: boolean }) {
    const draw = GLYPHS[post.model];
    return (
        <svg className="n-g" viewBox="0 0 210 110" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {onBlack ? draw?.("#fefefe", "#535353") : draw?.("#0f0f0f", "#cdcccc")}
        </svg>
    );
}
