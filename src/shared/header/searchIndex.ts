// What the search box looks through, built from the site's own data so a new
// case study or note can be found the day it is added.

import { CASE_STUDIES, NOTE_PROJECTS, type Result } from "@/data/caseStudies";
import { CTA } from "@/data/navigation";
import { POSTS } from "@/data/posts";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";

export const GROUPS = ["Go to", "Case studies", "Notes", "Actions"] as const;

export type Entry = {
    id: string;
    group: (typeof GROUPS)[number];
    title: string;
    /** Shown at the end of the row. */
    hint?: string;
    /** A page of this site. */
    to?: string;
    /** Anything else, opened in a new tab. */
    href?: string;
    copyEmail?: boolean;
    /** The panel beside the list. */
    outcome?: Result;
    line?: string;
    /** Also searched, and shown under the line. */
    words?: string[];
};

const firstSentence = (text: string) => text.split(/(?<=[.!?])\s/)[0];
const COUNT = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];
const count = (n: number) => COUNT[n] ?? String(n);

/** A note that carries a project is found by that project's words too. */
const noteWords = (slug: string, tags: string[]) => {
    const project = NOTE_PROJECTS[slug];
    return project ? [...new Set([...tags, ...project.stack, project.company, project.title.split(":")[0]])] : tags;
};

export const ENTRIES: Entry[] = [
    { id: "home", group: "Go to", title: "Home", to: "/", line: "Experience, stack, certificates and what colleagues say." },
    {
        id: "portfolio",
        group: "Go to",
        title: "Portfolio",
        to: "/portfolio",
        line: `${count(CASE_STUDIES.length)} case studies and ${count(PROJECTS.length).toLowerCase()} earlier projects.`,
    },
    { id: "blog", group: "Go to", title: "Blog", to: "/blog", line: `${count(POSTS.length)} notes on backend work and payments.` },
    { id: "contact", group: "Go to", title: "Contact", to: "/contact", line: "Email, phone, links and a form." },
    ...CASE_STUDIES.map(
        (c): Entry => ({
            id: `work-${c.slug}`,
            group: "Case studies",
            title: c.title,
            hint: c.domain,
            to: `/portfolio/${c.slug}`,
            outcome: c.outcome,
            line: firstSentence(c.summary),
            words: [...c.stack, c.company],
        }),
    ),
    ...POSTS.map(
        (p): Entry => ({
            id: `note-${p.slug}`,
            group: "Notes",
            title: p.title,
            hint: p.category,
            to: `/blog/${p.slug}`,
            line: firstSentence(p.excerpt),
            words: noteWords(p.slug, p.tags),
        }),
    ),
    { id: "copy", group: "Actions", title: "Copy email address", hint: PROFILE.email, copyEmail: true },
    { id: "cv", group: "Actions", title: CTA.downloadCv, hint: "PDF", href: PROFILE.cvUrl, words: ["resume"] },
    { id: "linkedin", group: "Actions", title: "Open LinkedIn", href: PROFILE.linkedin },
    { id: "github", group: "Actions", title: "Open GitHub", href: PROFILE.github },
    { id: "whatsapp", group: "Actions", title: CTA.whatsapp, href: PROFILE.whatsapp },
];

const LOOSE = 1000;

/** Where the query sits in the text; its letters in order, spread out, come
 *  after every plain match; -1 is no match. */
function score(query: string, text: string) {
    if (!query) return 0;
    const at = text.indexOf(query);
    if (at >= 0) return at;
    let from = 0;
    let gaps = 0;
    for (const letter of query) {
        const found = text.indexOf(letter, from);
        if (found < 0) return -1;
        gaps += found - from;
        from = found + 1;
    }
    return LOOSE + gaps;
}

function rank(query: string, e: Entry) {
    const byName = score(query, `${e.title} ${e.hint ?? ""}`.toLowerCase());
    if (byName >= 0 && byName < LOOSE) return byName;
    const rest = [...(e.words ?? []), e.line, e.outcome?.value, e.outcome?.label].join(" ").toLowerCase();
    return query && rest.includes(query) ? 400 : byName;
}

/** Names first, then skills and text. Loose matches only when nothing else fits. */
export function search(input: string): Entry[] {
    const query = input.trim().toLowerCase();
    let hits = ENTRIES.map((entry, i) => ({ entry, i, score: rank(query, entry) })).filter((h) => h.score >= 0);
    if (hits.some((h) => h.score < LOOSE)) hits = hits.filter((h) => h.score < LOOSE);
    const best = new Map<string, number>();
    for (const h of hits) best.set(h.entry.group, Math.min(best.get(h.entry.group) ?? Infinity, h.score));
    const place = (e: Entry) => (query ? best.get(e.group)! * GROUPS.length : 0) + GROUPS.indexOf(e.group);
    return hits.sort((a, b) => place(a.entry) - place(b.entry) || a.score - b.score || a.i - b.i).map((h) => h.entry);
}
