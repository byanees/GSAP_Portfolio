import purgecss from "@fullhuman/postcss-purgecss";
import cssnano from "cssnano";

const isProd = process.env.NODE_ENV === "production";

/**
 * Purging against the actual source keeps the shipped CSS to what the pages use.
 * Class names have to be written out in the source: one put together from pieces
 * ("n" + count) is not found, and its rules are stripped.
 *
 * Anything applied at runtime rather than written in JSX has to be safelisted,
 * or it will be stripped: Bootstrap's JS state classes and the classes our own
 * effects toggle.
 */
const safelist = {
  standard: [
    "html", "body", "root", "active", "show", "showing", "hide", "hiding",
    "collapse", "collapsing", "collapsed", "fade", "modal-open", "modal-backdrop",
    "offcanvas-backdrop", "is-active",
    "is-visible", "is-current", "at-magic-cursor",
    "dropdown-menu", "swiper-slide", "odometer",
  ],
  deep: [
    /^at-/, /^odometer/, /^carouselTicker/, /^swiper/, /^offcanvas/,
    /^terminal/, /^xp-/, /^reco-/, /^code-card/, /^web-card/,
    /^post-/, /^contact-/, /^engage-/, /^expertise-/, /^dev-/, /^stack-/,
    /^blog-cta/, /^case-/, /^site-logo/, /^skip-link/, /^ticker-/,
    /^stat-figure/, /^section-lead/, /^footer-email/, /^dg-/, /^cs-how/, /^pf-/, /^note-/, /^reel/,
  ],
  greedy: [/^is-/, /^has-/, /^js-/, /^data-/],
  // Theme tokens are declared in theme.css but often only used in custom.css.
  // Each file is purged on its own, so without this a token used nowhere in
  // theme.css (--at-neutral-200, for one) is dropped and every var() that
  // reads it falls back to nothing: borders and strokes silently vanish.
  variables: [/^--at-/, /^--bs-gutter/],
};

export default {
  plugins: isProd
    ? [
        purgecss({
          content: ["./index.html", "./src/**/*.{ts,tsx,svg}"],
          defaultExtractor: (content) => content.match(/[\w-/:%.]+(?<!:)/g) || [],
          safelist,
          // Custom properties are also set and read from script, where purging
          // cannot see them.
          variables: false,
          keyframes: true,
          // Vite runs PostCSS per stylesheet, so fonts.css is purged in
          // isolation: nothing in that file "uses" the faces it declares and
          // all six get dropped. It is the only file with @font-face, so this
          // setting protects nothing and only deletes our own fonts.
          fontFace: false,
        }),
        cssnano({ preset: "default" }),
      ]
    : [],
};
