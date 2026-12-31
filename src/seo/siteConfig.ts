// One source of truth for anything that needs an absolute URL or page-level
// copy: canonicals, Open Graph, the sitemap, robots.txt, and llms.txt all read
// from here so they can never drift apart. Names, numbers, and availability in
// the copy below come from src/data, so they change when the data does.
//
// Relative imports on purpose: vite.config.ts loads this file to fill in
// index.html and the web manifest, and it runs without the "@" alias.

import { AVAILABILITY } from "../data/availability";
import { PROFILE } from "../data/profile";

/** The canonical origin. Everything absolute is built from it. No trailing slash. */
export const SITE_URL = "https://byanees.com";

export const SITE_NAME = PROFILE.name;

/** The installed-app card: the web manifest's name and description. */
export const APP_NAME = `${PROFILE.name} — ${PROFILE.role}`;
export const APP_DESCRIPTION = `Full stack engineer in ${PROFILE.city}: product and backend software engineering on .NET, ABP.io, and Angular.`;

/** IndexNow key. Public by design: the protocol proves ownership by serving
 *  it at /<key>.txt, which the build writes. Rotating it means changing only
 *  this value. */
export const INDEXNOW_KEY = "e83d30d0e95ddf98f44152b439cd9f65";

/** The version in every share card's file name. LinkedIn, WhatsApp, and X
 *  cache cards by URL, so an overwrite in place keeps showing the old one.
 *  When the design or a title changes, raise this, run
 *  scripts/og-card/render.mjs, and delete the old files. */
export const OG_VERSION = "v5";

/** Fallback card for routes with no image of their own. */
export const OG_IMAGE = `/assets/imgs/og/og-card-${OG_VERSION}.png`;

/** A post or case study's own card, rendered from its title (and,
 *  for a case study, its result) by scripts/og-card/render.mjs. A shared link then shows what it is about, not
 *  the same portrait for every page. The prerender fails the build if a card
 *  is missing, so a new post cannot ship pointing at nothing. */
export function ogImageFor(section: "blog" | "portfolio", slug: string) {
  return `/assets/imgs/og/${section}/${slug}-${OG_VERSION}.png`;
}

/** Titles read "<page> — Muhammad Anees" everywhere. The home page is the one
 *  exception: it leads with the role, because that is the query it answers. */
export const TITLE_SUFFIX = ` — ${PROFILE.name}`;

/** Google cuts a title off at roughly 60 characters. A long post title is worth
 *  more whole than with the name tacked on and then truncated, so the suffix
 *  only goes on when there is room for it. */
const TITLE_BUDGET = 60;

export function pageTitle(title: string) {
  return title.length + TITLE_SUFFIX.length <= TITLE_BUDGET ? `${title}${TITLE_SUFFIX}` : title;
}

export function absoluteUrl(path: string) {
  if (path.startsWith("http")) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

type RouteMeta = { title: string; description: string };

/** Static routes. Detail pages build their own meta from post/case-study data. */
// Descriptions stay under ~155 characters, which is where Google truncates the
// snippet on desktop. Each one names the person, the role, and something only
// this page can answer, so it reads as a direct answer when quoted.
export const ROUTE_META: Record<string, RouteMeta> = {
  // The home page is the About page. Its title carries the role first and the titles recruiters
  // search second (PROFILE.alsoKnownAs); the descriptions name the rest, so
  // every title the work answers to appears on a page that ranks for the name.
  "/": {
    title: `${PROFILE.name} — ${PROFILE.role}, Product & Backend`,
    description: `Full stack engineer at Systems Limited, ${PROFILE.city}. Product and backend engineer in C#, ASP.NET Core, and Angular for fintech, telco, and enterprise.`,
  },
  "/portfolio": {
    title: pageTitle("Fintech, Telco & Enterprise Case Studies"),
    description:
      "Fintech, telco, and enterprise case studies: agentic delivery with LLM agents, Request to Pay over USSD, 800k-notification runs, and CI/CD that ships the tested image.",
  },
  "/blog": {
    title: pageTitle("Notes on .NET, Redis & Payments"),
    description:
      "Engineering write-ups from production: idempotent payments, EMV QR encoding, Redis connection limits, bulk push scheduling, and CI/CD on .NET.",
  },
  "/contact": {
    title: `Contact ${PROFILE.name} — Hire a ${PROFILE.role}`,
    description: `Hire ${PROFILE.name}, full stack .NET and Angular engineer and product engineer in ${PROFILE.location}. ${AVAILABILITY.metaLine}`,
  },
};
