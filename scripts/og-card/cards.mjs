// What goes on each share card, read from the site's own data so no title or
// number is typed twice. render.mjs turns the list into images.
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

const here = path.dirname(fileURLToPath(import.meta.url));
export const root = path.resolve(here, "../..");
/** The template. Its image and font paths are relative to this folder. */
export const template = path.join(here, "og-card.html");

/** A case study shows its `outcome`, or its first result when it has none.
 *  These show another of their results instead, named by its value. */
const RESULT_ON_CARD = { "preprod-image-promotion": "Same image" };

function resultFor(study) {
  const pick = RESULT_ON_CARD[study.slug];
  if (!pick) return study.outcome ?? study.results[0];
  const result = study.results.find((r) => r.value === pick);
  if (!result) throw new Error(`og-card: ${study.slug} has no result "${pick}"`);
  return result;
}

/** Every card: { file, kind, title, value, label, role, lead, initials, domain },
 *  `file` being the path under public/. */
export async function loadCards() {
  // The data files are TypeScript with "@/" imports, so load them through Vite.
  const vite = await createServer({
    root,
    logLevel: "error",
    appType: "custom",
    server: { middlewareMode: true },
    optimizeDeps: { noDiscovery: true, include: [] },
  });
  try {
    const { POSTS } = await vite.ssrLoadModule("/src/data/posts.ts");
    const { CASE_STUDIES, NOTE_PROJECTS } = await vite.ssrLoadModule("/src/data/caseStudies.ts");
    const { PROFILE } = await vite.ssrLoadModule("/src/data/profile.ts");
    const { HERO } = await vite.ssrLoadModule("/src/data/pages/site.ts");
    const { OG_IMAGE, SITE_URL, ogImageFor } = await vite.ssrLoadModule("/src/seo/siteConfig.ts");

    const sign = { initials: PROFILE.initials, domain: new URL(SITE_URL).host };
    return [
      { file: OG_IMAGE, kind: "site", title: PROFILE.name, role: PROFILE.role, lead: HERO.lead, ...sign },
      ...[...CASE_STUDIES, ...Object.values(NOTE_PROJECTS)].map((c) => ({
        file: ogImageFor("portfolio", c.slug),
        kind: "study",
        title: c.title,
        ...resultFor(c),
        ...sign,
      })),
      ...POSTS.map((p) => ({ file: ogImageFor("blog", p.slug), kind: "post", title: p.title, ...sign })),
    ];
  } finally {
    await vite.close();
  }
}

const escape = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
/** Keeps a short last word with the one before it, so it never gets a line to itself. */
const noOrphan = (text) => text.replace(/ (\S{1,4})$/, "\u00a0$1");

/** The template with one card's text in it. */
export async function cardHtml(card) {
  const html = await readFile(template, "utf8");
  // The comment at the top of the template names the placeholders too.
  return html.replace(/<!--[\s\S]*?-->/g, "").replace(/\{\{(\w+)\}\}/g, (_, key) => {
    const text = escape(card[key] ?? "");
    return key === "title" ? noOrphan(text) : text;
  });
}
