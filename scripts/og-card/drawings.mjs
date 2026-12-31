// The drawing on each share card, by the project's `model` in src/data. They
// are larger cousins of the small pictures beside the notes on /blog
// (src/shared/sections/notes/NoteGlyph.tsx): white on near black, with teal on
// the one thing that matters. Each fills the card's 412 x 494 tile, and keeps
// to x 42..370 so LinkedIn's crop does not cut it.

const INK = "#fefefe";
const FADED = "#8a8a8a";
const SOFT = "#4a4a4a";
const TEAL = "#00d4aa";
const TILE = "#0f0f0f";

const box = (x, y, w, h, r, fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
const frame = (x, y, w, h, r, stroke, width = 7) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="none" stroke="${stroke}" stroke-width="${width}"/>`;
const dot = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const line = (d, stroke, width = 7, more = "") =>
  `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
const grid = (columns, rows, draw) =>
  Array.from({ length: columns * rows }, (_, i) => draw(i % columns, Math.floor(i / columns))).join("");

/** One request on a smartphone and a keypad phone. Paid on the first, refused on the second. */
const requestToPay = () =>
  frame(46, 97, 146, 300, 28, INK) +
  dot(119, 247, 46, TEAL) +
  line("m98 248 15 15 28-31", TILE, 9) +
  frame(220, 97, 146, 300, 28, FADED) +
  frame(246, 124, 94, 104, 10, FADED, 6) +
  line("m277 160 32 32m0-32-32 32", FADED, 9) +
  grid(3, 4, (x, y) => box(246 + x * 35, 254 + y * 30, 24, 17, 6, FADED));

/** A run in chunks: six columns sent, two in hand, two waiting. */
const scheduler = () =>
  grid(10, 12, (x, y) => {
    const working = (x === 6 && y < 8) || (x === 7 && y < 5);
    return box(42 + x * 33.6, 51 + y * 33.6, 25, 25, 6, x < 6 ? INK : working ? TEAL : SOFT);
  });

/** The image that was tested is the image that ships: same core, two places. */
const promote = () => {
  const core = (y) => box(170, y, 72, 72, 16, TEAL);
  return (
    frame(100, 58, 212, 150, 30, INK) + core(97) +
    line("M206 230v44m-20-20 20 20 20-20", INK) +
    box(96.5, 296, 219, 157, 32, INK) + core(338)
  );
};

/** A bus from above, two seats either side of the aisle. One is yours. */
const bus = () => {
  const taken = ["1 0", "0 1", "3 1", "2 2", "0 3", "1 4", "3 4"];
  return (
    frame(84, 42, 244, 410, 48, INK) +
    line("M122 86h168", INK) +
    grid(4, 5, (x, y) => {
      const fill = x === 2 && y === 3 ? TEAL : taken.includes(`${x} ${y}`) ? SOFT : INK;
      return box(112 + x * 46 + (x > 1 ? 12 : 0), 126 + y * 60, 38, 42, 11, fill);
    })
  );
};

/** Three people in a row, one certificate with the decision on it. */
const certificate = () =>
  line("M86 86h240M206 114v40", SOFT) +
  [86, 206, 326].map((x) => dot(x, 86, 28, INK)).join("") +
  frame(86, 158, 240, 284, 26, INK) +
  line("M126 214h160M126 254h160M126 294h84", SOFT, 11) +
  dot(268, 372, 44, TEAL) +
  line("m248 373 14 14 27-30", TILE, 9);

/** Nine dashboards. */
const dashboards = () =>
  grid(3, 3, (x, y) => {
    const left = 42 + x * 114;
    const top = 83 + y * 114;
    const heights = [[24, 44, 34], [40, 22, 50], [30, 52, 40]][(x + y) % 3];
    const fresh = x === 1 && y === 1;
    return (
      box(left, top, 100, 100, 20, fresh ? TEAL : INK) +
      heights.map((h, i) => box(left + 22 + i * 21, top + 78 - h, 14, h, 4, TILE)).join("")
    );
  });

/** Connections climbing past the limit, and the one shared connection under them. */
const redis = () =>
  line("M46 184h320", FADED, 6, 'stroke-dasharray="1 19"') +
  line("M46 350C150 350 138 92 206 92S262 350 366 350", INK, 11) +
  line("M46 402h320", TEAL, 11);

/** A QR code, and one of the fields inside it: tag, length, value. */
const qr = () => {
  const size = 20;
  const left = 76;
  const top = 48;
  const eye = (x, y) => frame(left + x * size + 5, top + y * size + 5, 70, 70, 14, INK, 10) + box(left + x * size + 27, top + y * size + 27, 26, 26, 6, INK);
  const rows = ["", "", "", "", "", "1011010011011", "0110101101001", "1101001010110", "0010110101101", "00000101101", "00000110010", "00000011011", "00000101101"];
  const top5 = ["101", "011", "110", "001", "101"];
  const cells = [
    ...rows.flatMap((row, y) => [...row].map((on, x) => (on === "1" ? [x, y] : null))),
    ...top5.flatMap((row, y) => [...row].map((on, x) => (on === "1" ? [x + 5, y] : null))),
  ].filter(Boolean);
  return (
    eye(0, 0) + eye(9, 0) + eye(0, 9) +
    cells.map(([x, y]) => box(left + x * size + 1.5, top + y * size + 1.5, 17, 17, 4, INK)).join("") +
    box(76, 368, 62, 62, 14, INK) + box(148, 368, 62, 62, 14, TEAL) + box(220, 368, 116, 62, 14, SOFT)
  );
};

/** The work item picks one of three agents. What it made goes to a person. */
const agentic = () =>
  line("M206 118v38M88 200v-44h236v44M206 156v44", SOFT) +
  box(162, 46, 88, 72, 20, INK) +
  line("M184 72h44M184 92h26", TILE, 7) +
  box(46, 200, 84, 84, 22, SOFT) + box(164, 200, 84, 84, 22, TEAL) + box(282, 200, 84, 84, 22, SOFT) +
  line("M206 306v38m-16-16 16 16 16-16", INK) +
  dot(206, 384, 22, INK) +
  `<path d="M160 454c0-26 20-40 46-40s46 14 46 40z" fill="${INK}"/>`;

export const DRAWINGS = {
  agentic,
  rtp: requestToPay,
  scheduler,
  promote,
  bus,
  certificate,
  dashboards,
  redis,
  tlv: qr,
};
