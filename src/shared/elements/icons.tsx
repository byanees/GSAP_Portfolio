// The site's small icons, drawn on a 16 or 20 unit square in currentColor.

type Props = { size?: number; className?: string };

const svg = (viewBox: string, d: string, strokeWidth: number, { size, className }: Props) => (
    <svg className={className} viewBox={viewBox} width={size} height={size} fill="none" aria-hidden="true">
        <path d={d} stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

export const SearchIcon = (p: Props) => (
    <svg className={p.className} viewBox="0 0 16 16" width={p.size} height={p.size} fill="none" aria-hidden="true">
        <circle cx="7" cy="7" r="4.75" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10.5 10.5 14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
);
export const CloseIcon = (p: Props) => svg("0 0 16 16", "m3 3 10 10M13 3 3 13", 2, { size: 16, ...p });
export const CopyIcon = (p: Props) => svg("0 0 16 16", "M5.5 5.5h8v8h-8zM10.5 5.5v-3h-8v8h3", 1.6, { size: 16, ...p });
export const DownloadIcon = (p: Props) => svg("0 0 16 16", "M8 2v8M4.5 7 8 10.5 11.5 7M2.5 13.5h11", 1.7, { size: 16, ...p });
/** Leaves the site. */
export const OutIcon = (p: Props) => svg("0 0 16 16", "M4 12 12 4M5.5 4H12v6.5", 1.7, p);
export const ChevronIcon = (p: Props) => svg("0 0 20 20", "m7.5 4 6 6-6 6", 2, p);
export const ChevronDownIcon = (p: Props) => svg("0 0 20 20", "m4 7.5 6 6 6-6", 2, p);
export const BackIcon = (p: Props) => svg("0 0 20 20", "M16 10H4M9 5l-5 5 5 5", 2, p);
export const ChatIcon = (p: Props) =>
    svg("0 0 20 20", "M3 5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H8.5L5 16.4V13a2 2 0 0 1-2-2V5Z", 1.8, p);
export const TickIcon = (p: Props) => svg("0 0 20 20", "m4 10.5 4 4 8-9", 2.6, p);

/* The four that sit in a button's round chip. */
export const GoIcon = () => (
    <svg width="13" height="12" viewBox="0 0 13 12" fill="none" aria-hidden="true">
        <path d="M1 6h10.5M7 1.5 11.5 6 7 10.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);
export const SaveIcon = () => (
    <svg width="12" height="13" viewBox="0 0 12 13" fill="none" aria-hidden="true">
        <path
            d="M6 1v8.25M2.25 5.5 6 9.25 9.75 5.5M1 12h10"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);
export const SendIcon = () => (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
        <path
            d="M13.5 1.5 1.5 6l5 2.5L9 13.5zM13.5 1.5l-7 7"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);
export const LeaveIcon = () => (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" aria-hidden="true">
        <path d="M.75 9.94 9.94.75M3.19.75h6.75V7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);
