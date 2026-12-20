import type { ReactNode } from "react";
import type { ABOUT } from "@/data/pages/about";

type QuietKey = (typeof ABOUT.outside.quiet.items)[number]["key"];

/** The things on the Quieter hours shelf, and how wide each one is drawn. */
export const SHELF: Record<QuietKey, { width: number; art: ReactNode }> = {
    photo: {
        width: 148,
        art: (
            <svg viewBox="402 100 148 96" aria-hidden="true">
                <rect x="412" y="122" width="128" height="74" rx="10" fill="#26221f"/>
                <path d="M448 122l8-17h40l8 17Z" fill="#26221f"/>
                <rect x="412" y="138" width="128" height="32" fill="#a3653a"/>
                <circle cx="476" cy="157" r="32" fill="#e9e4da"/>
                <circle cx="476" cy="157" r="25" fill="#17324a"/>
                <circle cx="476" cy="157" r="13" fill="#3d7ca6"/>
                <circle cx="468" cy="149" r="5" fill="#fff"/>
                <circle cx="525" cy="130" r="4" fill="#f2694a"/>
                <rect x="420" y="113" width="18" height="9" rx="3" fill="#8b857c"/>
                <rect x="464" y="108" width="24" height="10" rx="2" fill="#f4efe2"/>
                <path className="shelf__flash" d="m476 78 8 22 22-10-10 22 22 8-22 8 10 22-22-10-8 22-8-22-22 10 10-22-22-8 22-8-10-22 22 10Z" fill="#fff"/>
            </svg>
        ),
    },
    book: {
        width: 160,
        art: (
            <svg viewBox="612 78 160 118" aria-hidden="true">
                <g>
                    <rect x="622" y="92" width="26" height="104" rx="2" fill="#1f5c4a"/>
                    <path d="M622 108h26M622 178h26" stroke="#f1dfb8" strokeWidth="3"/>
                </g>
                <g>
                    <rect x="650" y="108" width="20" height="88" rx="2" fill="#d94f3a"/>
                    <path d="M660 124v30" stroke="#f1dfb8" strokeWidth="4"/>
                </g>
                <g className="shelf__book">
                    <rect x="672" y="84" width="30" height="112" rx="2" fill="#23355e"/>
                    <path d="M672 100h30M672 180h30" stroke="#f1dfb8" strokeWidth="3"/>
                    <path d="M687 118v42" stroke="#f1dfb8" strokeWidth="4"/>
                </g>
                <rect x="704" y="102" width="18" height="94" rx="2" fill="#e3a93c"/>
                <rect className="shelf__leaning" x="734" y="96" width="24" height="100" rx="2" fill="#8c3b4a"/>
            </svg>
        ),
    },
    music: {
        width: 156,
        art: (
            <svg viewBox="832 104 156 92" aria-hidden="true">
                <rect x="842" y="146" width="136" height="50" rx="6" fill="#8a5430"/>
                <rect x="848" y="138" width="124" height="10" rx="3" fill="#5d361c"/>
                <ellipse cx="896" cy="136" rx="44" ry="9" fill="#181818"/>
                <ellipse cx="896" cy="135" rx="15" ry="3.5" fill="#f2694a"/>
                <path className="shelf__glint" d="M866 133q8-3 16-4" stroke="#777" strokeWidth="2" fill="none" strokeLinecap="round"/>
                <path d="M958 138V116L918 128" stroke="#8b857c" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="866" cy="172" r="8" fill="#efe2cb"/>
                <circle cx="890" cy="172" r="8" fill="#efe2cb"/>
                <path d="M912 164h52M912 172h52M912 180h52" stroke="#5d361c" strokeWidth="4"/>
                <g fill="#a8382c">
                    <path className="shelf__tune" d="M880 92v22a6 5 0 1 1-4-5V88l16-4v22a6 5 0 1 1-4-5V89Z"/>
                    <path className="shelf__tune" d="M914 84v24a6 5 0 1 1-4-5V82l10 6v6Z"/>
                </g>
            </svg>
        ),
    },
    film: {
        width: 140,
        art: (
            <svg viewBox="1068 82 140 114" aria-hidden="true">
                <rect x="1078" y="130" width="118" height="66" rx="5" fill="#1c1c1c"/>
                <g className="shelf__clapper">
                    <rect x="1078" y="106" width="120" height="21" rx="3" fill="#fefefe"/>
                    <path d="M1088 106h18l-12 21h-16v-4ZM1124 106h18l-12 21h-18ZM1160 106h18l-12 21h-18Z" fill="#1c1c1c"/>
                </g>
                <path d="M1078 152h118M1117 152v44M1156 152v44" stroke="#fefefe" strokeWidth="2"/>
            </svg>
        ),
    },
};
