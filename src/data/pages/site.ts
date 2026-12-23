// Copy for the pages, by section. The facts themselves (work, notes, profile,
// certificates) come from the other files in src/data.

import { METRICS } from "../metrics";
import { PROFILE } from "../profile";

export const HERO = {
    photo: `Portrait of ${PROFILE.name} on a rooftop in ${PROFILE.city}`,
    lead: "I work on the parts of a product that have to stay up: payment rails, schedulers, and the services behind them.",
    hint: "Drag the sun to see it by night.",
};

/** The one sentence under the hero. The numbers link to the work behind them. */
export const SUMMARY: (string | { text: string; to: string })[] = [
    "I've led the backend for telco agent apps serving ",
    { text: `${METRICS.agents} agents`, to: "/portfolio" },
    " across Tanzania, delivered Request to Pay to ",
    { text: `${METRICS.merchants} merchants`, to: "/portfolio#request-to-pay" },
    ", and built a scheduler that pushes ",
    { text: `${METRICS.notificationsPerRun} notifications`, to: "/portfolio#scheduler" },
    " per run.",
];

export const EXPERIENCE_COPY = {
    title: "Experience",
    lead: `Building fintech, telecom, and government systems since ${PROFILE.since}.`,
    swipe: "Swipe for earlier roles",
    drag: "Drag the cards to turn the wheel.",
    wheel: (roles: number) => `${roles} roles on a wheel, newest first. Use the left and right arrow keys`,
    payroll: "Payroll by",
};

export const COLLEAGUES = {
    title: "What colleagues say",
    /** The network's name between these two is a link. */
    lead: ["Written on ", " by some of the people I've worked with."],
    tap: "Tap a card to read it in full.",
    rope: "Five recommendations hanging on a thread",
};

export const STACK = {
    title: "The whole stack, in one sentence",
    bar: "Technologies I work with",
};

export const CREDENTIALS = {
    title: "Education & certificates",
    verify: "Verify",
    more: (left: number) => `+${left} more`,
    showAll: (total: number) => `Show all ${total} certificates`,
};

export const OUTSIDE = {
    title: "Outside work",
    lead: "Where the rest of my time goes.",
    gym: { title: "Gym", text: "Almost five days a week. My steadiest habit.", art: "A lifter presses a loaded barbell overhead" },
    cricket: {
        title: "Cricket",
        text: "Mostly following it, less often playing.",
        art: "A batter's end: stumps, a bat and a ball",
        hint: "Bowl, then hit as it reaches the bat.",
    },
    fifa: { title: "FIFA", text: "My football happens on a controller.", hint: "Tap a corner of the goal to shoot." },
    run: {
        title: "Running & hiking",
        text: "An occasional run, an occasional hike.",
        art: "A hiker walks up a ridge to a flag while the sun goes down",
    },
    quiet: { title: "Quieter hours", photography: "Photography", books: "Books", music: "Music", films: "Films & series" },
};

export const HIRE = { title: "Hire me full-time" };

export const WORK = {
    title: "What I've built",
    lead: "Six production systems from fintech, telecom and enterprise work. Each picture is a small working model, so press it.",
    index: "Projects",
    read: "Read the case study",
    earlier: "Earlier projects",
};

export const CASE_STUDY = {
    back: "All work",
    problem: "The problem",
    built: "What I built",
    notes: "The notes behind it",
    next: "Next case study",
    facts: { company: "Company", role: "Role", years: "Years", region: "Region", stack: "Built with" },
};

export const NOTES = {
    title: "Notes from building systems",
    lead: "Backend, payments, and scaling lessons from production work. Each note opens with the thing it explains, working.",
    closing: "New notes go up here first, then on LinkedIn.",
    follow: "Follow on LinkedIn",
    suggest: "Suggest a topic",
};

export const NOTE = {
    back: "All notes",
    contents: "On this page",
    tags: "Filed under",
    caseStudy: "Read the case study",
    more: "More notes",
    copy: "Copy",
};

/** The page itself. The form's words are CONTACT, in ./contact. */
export const LETTER = {
    lead: "Tell me what you're building and I'll tell you how I can help.",
    hints: {
        name: "Add your name so I know who's writing.",
        email: "That email looks incomplete. Check the part after the @.",
        message: "Add a line or two about what you need.",
    },
    status: {
        idle: "Goes straight to my inbox. I reply within 24 hours.",
        sending: "Sending",
        invalid: "Check the highlighted fields above.",
        sent: "Message sent. I reply within 24 hours.",
        failed: `That didn't send. Try again, or email me at ${PROFILE.email}.`,
        offline: `Couldn't reach the server. Check your connection, or email me at ${PROFILE.email}.`,
    },
};

export const MISSING = {
    /** Said by the menu bar. */
    label: "Not found",
    caseStudy: "There's no case study here.",
    note: "There's no note here.",
};
