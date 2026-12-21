// About page copy, including the FAQ. The opening line is PROFILE.aboutLead and
// the summary is PROFILE.summary; experience, stack, and credentials are in
// profile.ts. The FAQ is also published as FAQPage structured data.

import { AVAILABILITY } from "../availability";
import { METRICS } from "../metrics";
import { PROFILE } from "../profile";
import type { ToolIconKey } from "@/shared/sections/dev/toolIcons";

export type FaqItem = { question: string; answer: string };

/** Shown on the About page, and sent to search and answer engines as FAQPage
 *  structured data. Plain text only: the same string goes into both. */
export const FAQ: FaqItem[] = [
    {
        question: "What is your current role?",
        answer: `I'm a ${PROFILE.role} at Systems Limited. The work is product engineering as much as full stack: .NET 9 and ABP.io services on the backend, Angular micro-frontends on the front, and each feature owned from the API contract to the dashboard and through go-live.`,
    },
    {
        question: "What technologies do you specialize in?",
        answer: ".NET 9 and ABP.io on the backend, Angular and React on the frontend, and Docker, Kubernetes, and AWS for infrastructure, with most of my work in fintech, telecom, and government platforms.",
    },
    {
        question: "What kind of projects have you worked on?",
        answer: `Enterprise platforms with 10+ government and third-party integrations, telco agent apps serving ${METRICS.agents} agents across Tanzania, Request to Pay adopted by ${METRICS.merchants} merchants, EMV QR payments, and earlier client products like an AI assistant and a Dubai property platform.`,
    },
    {
        question: "Do you work with AI tools?",
        answer: "Yes, every day: I'm an AI-native engineer. I run a supervised agentic setup in Cursor: the work item picks one of three LLM mode agents (L3 support, feature delivery, or triage), each with its own playbook and tools over MCP. The agent investigates, fixes, tests, and opens PRs; merges, migrations, and database writes stay with me. It runs in Cursor today, and the same files work in Claude Code or any other agent.",
    },
    {
        question: "Are you available for new opportunities?",
        answer: AVAILABILITY.faq.roles,
    },
    {
        question: "Can you handle both frontend and backend?",
        answer: "Yes. I build Angular micro-frontends and React apps on the frontend and .NET microservices on the backend, and I've shipped features end to end across both.",
    },
    // {
    //     question: "Do you take freelance or contract work?",
    //     answer: AVAILABILITY.faq.freelance,
    // },
];

export const ABOUT = {
    hero: {
        kicker: `${PROFILE.role} · Product & backend · ${PROFILE.city}`,
        /** The home page's h1. */
        title: PROFILE.name,
    },
    portrait: {
        /** "1:11 pm in Islamabad", then how far that is from the visitor. */
        clock: (time: string) => `${time} in ${PROFILE.city}`,
        offset: (gap: string, ahead: boolean) => `${gap} ${ahead ? "ahead of" : "behind"} you`,
        sameTime: "Same time as you",
        showDay: "See it by day",
        showNight: "See it by night",
    },
    /** The two scrolling rails under the hero. `tools` are keys into
     *  TOOL_ICONS (src/shared/sections/dev/toolIcons.ts), which holds each
     *  tool's display name and brand mark. */
    ticker: {
        label: "Technologies I work with",
        pauseLabel: "Pause",
        playLabel: "Play",
        tools: [
            "dotnet",
            "angular",
            "react",
            "typescript",
            "nextjs",
            "nodejs",
            "nestjs",
            "postgresql",
            "sqlserver",
            "redis",
            "mongodb",
            "rabbitmq",
            "docker",
            "kubernetes",
            "aws",
            "githubactions",
            "nginx",
        ] satisfies ToolIconKey[],
        practices: [
            "ABP.io",
            "Microservices",
            "Micro-frontends",
            "Clean Architecture",
            "Domain-Driven Design",
            "EMV QR",
            "REST & GraphQL",
            "Agentic AI workflows",
            "LLM agents & MCP",
        ],
    },
    /** Each role is a card in a deck, newest on top. */
    experience: {
        eyebrow: "my journey",
        title: "Experience",
        lead: `Building fintech, telecom, and government systems since ${PROFILE.since}.`,
        payrollLabel: "Payroll by",
        /** Read after an organisation's name on its logo link. */
        siteLabel: "website (opens in a new tab)",
        stackLabel: "Worked with",
        impactLabel: "Impact",
        moreLabel: "View details",
        closeLabel: "Close details",
        deckLabel: "Roles, newest first",
        indexLabel: "Jump to a role",
        prevLabel: "Newer role",
        nextLabel: "Older role",
    },
    /** The stack as one sentence; each tool group opens a note with the rest of its layer. */
    stack: {
        eyebrow: "my stack",
        title: "The whole stack, in one sentence",
        intro: "Pick a highlighted tool to see the rest of that layer, and where it shows up in my work.",
        moreLabel: (n: number, layer: string) => `${n} more in ${layer}`,
        toolsLabel: "Everything in this layer",
        usedInLabel: "Shows up in",
        /** For a layer no single case study is about. */
        everywhere: "Every project I ship",
        principlesLabel: "Held together by",
    },
    credentials: {
        eyebrow: "what I studied",
        title: "Education & certificates",
        lead: "A computer science degree, then courses in the tools I build with and the security my work depends on.",
        courseworkLabel: "Coursework",
        kindLabel: "Course certificate",
        verifyLabel: "Verify",
        pdfLabel: "PDF",
        newTabLabel: "(opens in a new tab)",
        siteLabel: "website (opens in a new tab)",
        languagesTitle: "Languages",
    },
    /** Life away from work. Each `key` has its own drawing in dev/outside. */
    outside: {
        eyebrow: "off the clock",
        title: "Outside work",
        lead: "Where the rest of my time goes.",
        photo: {
            src: "/assets/imgs/me/outside-work",
            alt: "Muhammad Anees on a rooftop at dusk, city lights out of focus behind",
        },
        interests: [
            { key: "gym", name: "Gym", detail: "Almost five days a week. My steadiest habit." },
            { key: "cricket", name: "Cricket", detail: "Mostly following it, less often playing." },
            { key: "fifa", name: "FIFA", detail: "My football happens on a controller." },
            { key: "trail", name: "Running & hiking", detail: "An occasional run, an occasional hike." },
        ],
        /** Shown after the pin moves. One plate for each day of the week. */
        weightStack: {
            label: "Plates on the weight stack",
            plates: [
                { count: "One plate.", line: "Just a warm-up." },
                { count: "Two plates.", line: "A slow week." },
                { count: "Three plates.", line: "Getting there." },
                { count: "Four plates.", line: "Close." },
                { count: "Five plates.", line: "My week, almost." },
                { count: "Six plates.", line: "Showing off." },
                { count: "Seven plates.", line: "Even I rest." },
            ],
        },
        quiet: {
            name: "Quieter hours",
            items: [
                { key: "photo", label: "Photography" },
                { key: "book", label: "Books" },
                { key: "music", label: "Music" },
                { key: "film", label: "Films & series" },
            ],
        },
    } as const,
    /** The pass itself is AVAILABILITY.fullTime. */
    workWithMe: {
        // eyebrow: "two ways to work together",
        // title: "Hire me full-time, or bring me in for a project",
        eyebrow: "work together",
        title: "Hire me full-time",
    },
    /** Laid out as a chat: the visitor's questions, and my replies. */
    faq: {
        eyebrow: "FAQ",
        title: "Ask me anything",
        lead: "These come up most. Tap one for my answer.",
        more: "Something else on your mind?",
    },
};
