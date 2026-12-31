// What goes on each share card, read from the site's own data so no title or
// number is typed twice. render.mjs turns the list into images.
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";
import { DRAWINGS } from "./drawings.mjs";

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

const PHOTO = '<img src="../../public/assets/imgs/hero/day.webp" alt="">';

function drawing(model) {
  const draw = DRAWINGS[model];
  if (!draw) throw new Error(`og-card: no drawing for "${model}", add one to drawings.mjs`);
  return `<svg viewBox="0 0 412 494">${draw()}</svg>`;
}

/** Every card: { file, kind, title, picture, value, label, role, lead, name,
 *  initials, domain }, `file` being the path under public/. */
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

    const modelOf = (slug) => POSTS.find((p) => p.slug === slug).model;
    // A project told inside a note shares the note's drawing.
    const told = Object.entries(NOTE_PROJECTS).map(([slug, project]) => ({ ...project, model: modelOf(slug) }));

    const sign = { name: PROFILE.name, initials: PROFILE.initials, domain: new URL(SITE_URL).host };
    return [
      { file: OG_IMAGE, kind: "site", title: PROFILE.name, picture: PHOTO, role: PROFILE.role, lead: HERO.lead, ...sign },
      ...[...CASE_STUDIES, ...told].map((c) => ({
        file: ogImageFor("portfolio", c.slug),
        kind: "study",
        title: c.title,
        picture: drawing(c.model),
        ...resultFor(c),
        ...sign,
      })),
      ...POSTS.map((p) => ({ file: ogImageFor("blog", p.slug), kind: "post", title: p.title, picture: drawing(p.model), ...sign })),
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
    if (key === "picture") return card.picture;
    const text = escape(card[key] ?? "");
    return key === "title" ? noOrphan(text) : text;
  });
}
