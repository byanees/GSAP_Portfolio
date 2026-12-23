// Personal details, experience, and skills. Sourced from Anees' CV.
//
// Identity and contact details live here and nowhere else: the header, footers,
// sidebar, contact page, structured data, index.html, the web manifest, and
// llms.txt all read them from PROFILE.
//
// Import other data files with a relative path ("./metrics"), never "@/data/…":
// vite.config.ts loads this file without the "@" alias.

import { METRICS } from "./metrics";

const CITY = "Islamabad";
const COUNTRY = "Pakistan";
const TIMEZONE_ABBR = "PKT";
const UTC_OFFSET = "UTC+5";
/** Written once, for people. The tel: and WhatsApp links are derived from it. */
const PHONE = "+92 339 000 4208";
const PHONE_DIGITS = PHONE.replace(/\D/g, "");

export const PROFILE = {
  name: "Muhammad Anees",
  shortName: "Anees",
  /** The mark in the logo, the loader, the reel, and the post byline. */
  initials: "MA",
  role: "Full Stack Engineer",
  /** The other titles the same work is hired under. Published as the
   *  occupation's alternate names, in llms.txt, and in the page meta, so a
   *  search for any of them finds this one person. Only titles the experience
   *  below backs up. */
  alsoKnownAs: ["Product Engineer", "Software Engineer", "Backend Engineer", "AI-Native Software Engineer"],
  city: CITY,
  country: COUNTRY,
  /** ISO 3166 code, for the Person schema's address. */
  countryCode: "PK",
  location: `${CITY}, ${COUNTRY}`,
  timezoneAbbr: TIMEZONE_ABBR,
  utcOffset: UTC_OFFSET,
  /** "PKT (UTC+5)". */
  timezone: `${TIMEZONE_ABBR} (${UTC_OFFSET})`,
  /** The IANA zone behind `timezone`, for the About page's live clock. */
  timezoneId: "Asia/Karachi",
  /** The year the career started. Footers and the About page count from it. */
  since: 2023,
  email: "hello@byanees.com",
  phone: PHONE,
  phoneHref: `tel:+${PHONE_DIGITS}`,
  /** Opens a WhatsApp chat with the same number. */
  whatsapp: `https://wa.me/${PHONE_DIGITS}`,
  linkedin: "https://www.linkedin.com/in/byaneees/",
  github: "https://github.com/byanees",
  /** Empty until the address is known. While it is, the footer and the contact
   *  page show "Instagram" as a button that says the link is still to come. */
  instagram: "",
  // upwork: "https://www.upwork.com/freelancers/~018e9a658c85846d75",
  cvUrl: "/assets/cv/Muhammad-Anees-Full-Stack-Engineer-CV.pdf",
  /** About page banner, one photo for each half of the Islamabad day. Each
   *  base path has three files: -2400 and -1400 (16:7, the subject on the left
   *  and the background extended to the right) and -sm (5:4, for phones). */
  portrait: {
    day: "/assets/imgs/me/about-day",
    night: "/assets/imgs/me/about-night",
  },
  /** Square, 800x800. The Person schema's image, which search engines show
   *  as the profile photo. */
  headshot: "/assets/imgs/me/headshot.jpg",
  heroLead: `${METRICS.years} years on fintech, telecom, and government platforms, from backend services to the UI. Now a full stack engineer at Systems Limited, owning product features end to end on .NET 9, ABP.io, and Angular micro-frontends.`,
  /** About page opening line. Deliberately different from heroLead, which the
   *  home hero already prints. */
  aboutLead:
    "I work on the parts of a product that have to stay up: payment rails, schedulers, and the services behind them. Three years in, across fintech, telecom, and government platforms.",
  summary: `I've led the backend for telco agent apps serving ${METRICS.agents} agents across Tanzania, delivered Request to Pay to ${METRICS.merchants} merchants, and built a scheduler that pushes ${METRICS.notificationsPerRun} notifications per run. Today I build enterprise platforms on .NET 9, ABP.io, and Angular micro-frontends, using domain-driven design across a microservices architecture, in a supervised, agentic Cursor workflow where I own every irreversible step.`,
};

type Highlight = { value: string; label: string };

export type OrgLogo = { name: string; url: string; src: string; width: number; height: number };

export type ExperienceItem = {
  period: string;
  company: string;
  /** The employer's site, for the Person schema's worksFor. */
  companyUrl?: string;
  /** Employer logos, transparent so they sit straight on the card. Each links
   *  to that company's own site. */
  logos?: OrgLogo[];
  role: string;
  /** Who paid the salary, where that was not `company`. Shown as their logo. */
  payroll?: { name: string; url: string; logo: { src: string; width: number; height: number } };
  location: string;
  current?: boolean;
  summary: string;
  highlights: Highlight[];
  stack: string[];
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: "Jan 2026 - Present",
    company: "Systems Limited",
    companyUrl: "https://www.systemsltd.com",
    // The white version: the current role sits on the dark card.
    logos: [{ name: "Systems Limited", url: "https://www.systemsltd.com", src: "/assets/imgs/orgs/systems.svg", width: 202, height: 52 }],
    role: "Full Stack Engineer",
    location: "Islamabad, PK",
    current: true,
    summary:
      "Owning features end to end on enterprise platforms, on .NET 9, ABP.io, and Angular micro-frontends in a supervised, agentic Cursor workflow: government integrations, bilingual notifications, analytics dashboards, and L3 hypercare after go-live.",
    highlights: [
      { value: "10+", label: "government and third-party systems integrated" },
      { value: "40+", label: "production incidents fixed under an 8-hour SLA" },
      { value: "9", label: "dashboards, each served by one cached API" },
    ],
    stack: [".NET 9", "ABP.io", "Angular 20", "DDD", "HyperPay", "Cursor"],
  },
  {
    period: "Aug 2024 - Jan 2026",
    company: "Axian Group",
    logos: [{ name: "Axian Group", url: "https://www.axian-group.com", src: "/assets/imgs/orgs/axian.webp", width: 415, height: 160 }],
    role: "Software Engineer",
    payroll: { name: "DPL", url: "https://www.dplit.com", logo: { src: "/assets/imgs/orgs/dpl.webp", width: 388, height: 96 } },
    location: "Islamabad, PK",
    summary:
      "Led development of enterprise telecom agent apps for Tanzania and Togo, managing a small engineering team: SIM registration, SIM swap, re-identification, and airtime and bundle subscriptions, plus the payment and messaging systems behind them.",
    highlights: [
      { value: METRICS.merchants, label: "merchants on Request to Pay" },
      { value: METRICS.notificationsPerRun, label: "notifications per run" },
      { value: METRICS.concurrentSessions, label: "concurrent sessions" },
    ],
    stack: [".NET 8", "Microservices", "Redis", "EMV QR"],
  },
  {
    period: "Dec 2023 - Aug 2024",
    company: "Axontick Technologies",
    logos: [{ name: "Axontick Technologies", url: "https://www.axontick.com", src: "/assets/imgs/orgs/axontick.webp", width: 128, height: 128 }],
    role: "Full Stack Developer",
    location: "Remote",
    summary:
      "Built the React frontend for an AI assistant, completed a Dubai property platform on React and .NET Core, and integrated payments across client products.",
    highlights: [
      { value: "3,000+", label: "users on the AI assistant" },
      { value: "30%", label: "faster listing approvals" },
      { value: "25%", label: "higher payment success" },
    ],
    stack: ["React", ".NET Core", "Stripe", "PassportJS"],
  },
  {
    period: "Mar 2023 - Aug 2023",
    company: "LantroTech & Bytewise",
    logos: [
      { name: "LantroTech", url: "https://www.lantrotech.com", src: "/assets/imgs/orgs/lantrotech.webp", width: 256, height: 160 },
      { name: "Bytewise", url: "https://www.bytewiseltd.com", src: "/assets/imgs/orgs/bytewise.webp", width: 251, height: 56 },
    ],
    role: "Web Developer & MERN Stack Fellow",
    location: "Islamabad, PK",
    summary:
      "Developed reusable React components for a payment gateway platform, and built REST APIs with Node.js, Express, and MongoDB in a 4-member backend team.",
    highlights: [{ value: "35%", label: "less UI development time" }],
    stack: ["React", "Node.js", "Express", "MongoDB"],
  },
];

export const EXPERTISE = [
  {
    key: "backend",
    title: "Backend Engineering",
    description:
      "REST APIs and microservices in C# on .NET 9 and ABP.io, shaped with domain-driven design and clean architecture, and integrations with government and third-party systems built on retries, timeouts, and idempotent writes.",
    tags: ["C#", "ASP.NET Core", ".NET 9", "ABP.io", "EF Core", "PostgreSQL", "Redis"],
  },
  {
    key: "fintech",
    title: "Fintech & Payments",
    description:
      "EMV-compliant QR payments with TLV encoding, Request to Pay flows, bulk payment validation, and HyperPay and Stripe integrations.",
    tags: ["EMV QR", "TLV", "HyperPay", "Stripe"],
  },
  {
    key: "frontend",
    title: "Frontend Development",
    description:
      "Angular micro-frontends and React apps, from admin portals to analytics dashboards with filtering and exports.",
    tags: ["Angular", "React", "Next.js", "TypeScript"],
  },
  {
    key: "infra",
    title: "Cloud & DevOps",
    description:
      "Containerised services on Docker and Kubernetes, CI/CD with Jenkins and GitHub Actions, AWS, and ELK for observability.",
    tags: ["Docker", "Kubernetes", "AWS", "GitHub Actions", "ELK"],
  },
];

/**
 * The stack as layers a request passes through, top to bottom. From the CV's skills section.
 * On the About page the layers read as one sentence: `lead`, then the `featured`
 * tools, then `after`. The rest of `items` opens as that layer's note.
 */
export const STACK_LAYERS = [
  {
    key: "interface",
    name: "Interface",
    role: "What people click, scan, and export.",
    lead: "I build interfaces in",
    featured: ["Angular", "React"],
    after: ",",
    items: ["Angular", "React", "Next.js", "TypeScript", "Micro-frontends", "Redux Toolkit", "Tailwind CSS"],
    usedIn: ["qualification-certificate-workflow"],
  },
  {
    key: "services",
    name: "Services",
    role: "APIs and business rules, split into services.",
    lead: "back them with services on",
    featured: [".NET 9 (ABP.io)", "Node.js/NestJS"],
    after: ",",
    items: ["C#", "ASP.NET Core", ".NET 9", "ABP.io", "Node.js", "NestJS", "Express.js", "GraphQL", "REST", "WebSockets"],
    usedIn: ["request-to-pay", "bulk-push-notification-scheduler", "otapp-bus-ticketing"],
  },
  {
    key: "data",
    name: "Data & messaging",
    role: "Where state lives and work gets queued.",
    lead: "keep state in",
    featured: ["PostgreSQL", "SQL Server"],
    after: ",",
    items: ["PostgreSQL", "SQL Server", "MongoDB", "Redis", "RabbitMQ", "EF Core", "AWS SQS"],
    usedIn: [] as string[],
  },
  {
    key: "platform",
    name: "Platform",
    role: "Containers, gateways, and cloud underneath.",
    lead: "run it on",
    featured: ["Docker", "Kubernetes"],
    after: ",",
    items: ["Docker", "Kubernetes", "AWS EC2, S3 & Lambda", "Nginx", "WSO2"],
    usedIn: [] as string[],
  },
  {
    key: "delivery",
    name: "Delivery",
    role: "Shipping changes and watching them run.",
    lead: "and ship it through",
    featured: ["GitHub Actions", "Jenkins"],
    after: ".",
    items: ["GitHub Actions", "Jenkins", "ELK"],
    usedIn: ["preprod-image-promotion", "supervised-agentic-delivery"],
  },
];

export const STACK_PRINCIPLES = ["Clean Architecture", "Domain-driven design", "Agentic AI workflows", "LLM agents over MCP"];

/** Education, from the CV. */
export const EDUCATION = {
  degree: "BS Computer Science",
  school: "COMSATS University Islamabad",
  schoolUrl: "https://www.comsats.edu.pk",
  logo: { src: "/assets/imgs/orgs/comsats.webp", width: 100, height: 100 },
  period: "Sept 2020 - June 2024",
  coursework: [
    "Data Structures & Algorithms",
    "Database Systems",
    "Operating Systems",
    "Object Oriented Programming",
    "Machine Learning & DevOps",
  ],
};

export type Certificate = {
  name: string;
  issuer: string;
  /** ISO date. */
  issued: string;
  /** The issuer's public verification page or, where there is none, the
   *  certificate itself as a PDF on this site. */
  url: string;
};

/** Course certificates, newest first. Dates are the ones printed on
 *  each certificate. */
export const CERTIFICATIONS: Certificate[] = [
  {
    name: "Building with the Claude API",
    issuer: "Anthropic",
    issued: "2026-12-22",
    url: "https://academy.claude.com/verify/395ad7b2052d5285c5c677b3cbbce876",
  },
  {
    name: "Claude Platform 101",
    issuer: "Anthropic",
    issued: "2026-12-14",
    url: "https://academy.claude.com/verify/48cf7c518960d7ef172c2285c668cb21",
  },
  {
    name: "Claude Code in Action",
    issuer: "Anthropic",
    issued: "2026-11-16",
    url: "https://verify.skilljar.com/c/egfmuyhj3uw6",
  },
  {
    name: "Cybersecurity Essentials V3",
    issuer: "MetaCompliance",
    issued: "2025-10-20",
    url: "/assets/certificates/cybersecurity-essentials-v3.pdf",
  },
  {
    name: "OWASP 2021: Web Application Security Awareness",
    issuer: "MetaCompliance",
    issued: "2025-07-04",
    url: "/assets/certificates/owasp-2021.pdf",
  },
];

export const LANGUAGES = [
  { name: "English", level: "Fluent" },
  { name: "Urdu", level: "Native" },
];
