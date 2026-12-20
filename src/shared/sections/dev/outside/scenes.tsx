/** A day-night match: the ball takes middle stump and the lit bails fly. */
export function CricketScene() {
    return (
        <svg className="hobby__art" viewBox="0 0 340 232" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
            <defs>
                <radialGradient id="hobby-floodlight">
                    <stop stopColor="#fff3c4" stopOpacity="0.34"/>
                    <stop offset="1" stopColor="#fff3c4" stopOpacity="0"/>
                </radialGradient>
            </defs>
            <g>
                <circle cx="46" cy="72" r="74" fill="url(#hobby-floodlight)"/>
                <path d="M46 84V182" stroke="#2d4268" strokeWidth="5"/>
                <rect x="24" y="58" width="44" height="28" rx="4" fill="#2d4268"/>
                <g fill="#fff6d8">
                    <circle cx="33" cy="66" r="4"/>
                    <circle cx="46" cy="66" r="4"/>
                    <circle cx="59" cy="66" r="4"/>
                    <circle cx="33" cy="78" r="4"/>
                    <circle cx="46" cy="78" r="4"/>
                    <circle cx="59" cy="78" r="4"/>
                </g>
            </g>
            <path d="M-600 180H1000V240H-600Z" fill="#2c6b43"/>
            <path d="M122 180H268L326 240H64Z" fill="#c9a873"/>
            <path d="M96 207H294" stroke="#fefefe" strokeWidth="3"/>
            <g className="cricket__stump">
                <rect x="164" y="72" width="11" height="124" rx="4" fill="#f4efe2"/>
                <rect className="cricket__led" x="164" y="72" width="11" height="16" rx="4" fill="#ff5a4e"/>
            </g>
            <g className="cricket__stump cricket__stump--hit">
                <rect x="190" y="72" width="11" height="124" rx="4" fill="#f4efe2"/>
                <rect className="cricket__led" x="190" y="72" width="11" height="16" rx="4" fill="#ff5a4e"/>
            </g>
            <g className="cricket__stump">
                <rect x="216" y="72" width="11" height="124" rx="4" fill="#f4efe2"/>
                <rect className="cricket__led" x="216" y="72" width="11" height="16" rx="4" fill="#ff5a4e"/>
            </g>
            <rect className="cricket__bail cricket__bail--left" x="165" y="63" width="30" height="8" rx="4" fill="#ff5a4e"/>
            <rect className="cricket__bail cricket__bail--right" x="196" y="63" width="30" height="8" rx="4" fill="#ff5a4e"/>
            <g className="cricket__ball">
                <circle cx="182" cy="140" r="12" fill="#ff5fa2"/>
                <path d="M175 131q9 9 6 20" stroke="#fff" strokeWidth="2" fill="none"/>
            </g>
        </svg>
    );
}

/** First light over a run of ridges, with a hiker on the nearest. */
export function TrailScene() {
    return (
        <svg className="hobby__art" viewBox="0 0 427 300" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
            <circle className="trail__sun" cx="318" cy="132" r="44" fill="#f2694a"/>
            <g className="trail__ridge trail__ridge--far">
                <path d="M-10 300V190L50 160 96 182 160 138 226 178 286 150 352 186 420 152 500 180V300Z" fill="#dd8a68"/>
            </g>
            <g className="trail__ridge trail__ridge--mid">
                <path d="M-10 300V218L62 192 130 222 206 178 270 214 340 188 410 218 500 196V300Z" fill="#a8565a"/>
            </g>
            <g className="trail__ridge trail__ridge--near">
                <path d="M-10 300V246L70 226 150 250 240 214 316 244 392 222 500 250V300Z" fill="#663850"/>
            </g>
            <g className="trail__hiker" stroke="#2a1b2e" strokeLinecap="round" strokeLinejoin="round" fill="none">
                <circle cx="322" cy="200" r="5.5" fill="#2a1b2e" stroke="none"/>
                <path d="M321 208 318 224M320 211 331 218" strokeWidth="4.5"/>
                <path className="trail__leg trail__leg--front" d="M318 224 327 231 328 242" strokeWidth="4.5"/>
                <path className="trail__leg trail__leg--back" d="M318 224 316 233 311 242" strokeWidth="4.5"/>
                <path d="M333 212 337 241" strokeWidth="2"/>
                <path d="M313 207h-5q-3 0-3 4v9q0 3 3 3h6Z" fill="#f2694a" stroke="none"/>
            </g>
            <path d="M-60 300V276Q90 250 180 262T330 238T560 262V300Z" fill="#2a1b2e"/>
        </svg>
    );
}
