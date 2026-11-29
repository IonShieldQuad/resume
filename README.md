# Resume

The source of my CV page: one hand-written HTML file styled as a dark HUD, written twice in English and Russian, with a print stylesheet for saving it as a PDF. No generator, no build step, no framework.

Live: https://ionshieldquad.github.io/resume/

## What it does

The page opens in English: name, role line, status chips, contact buttons, then five numbered sections (Profile, Stack & Tools, Education, Projects & client work, Interview Q&A). The `RU` button in the top bar switches to a separately written Russian copy of the same five sections; the choice is stored in `localStorage` under `resume-lang` and reused on the next visit.

The print button opens every collapsed `<details class="qa">` entry, calls `window.print()`, and restores the previous open and closed states on `afterprint`, so a PDF gets all the answers without the screen layout changing. The `@media print` blocks in `assets/style.css` flip the palette to black on white and keep only the active language.

Sections fade in as they scroll into view through an `IntersectionObserver` at threshold 0.12. Without `IntersectionObserver`, or with `prefers-reduced-motion: reduce`, everything is shown immediately.

## How it works

`index.html` is 749 lines and carries both languages as sibling blocks:

```html
<div class="lang active" data-lang="en"> ... </div>
<div class="lang" data-lang="ru"> ... </div>
```

`applyLang()` in `assets/main.js` toggles the `active` class (`.lang { display: none }`), sets `aria-pressed` on the two buttons, rewrites `document.title` from a `TITLES` map, replaces the few strings marked `data-tr` (`SYS.STATUS`, the print button's label), sets `html.lang`, and writes `resume-lang`. Nothing is fetched or templated: changing language is a class toggle over duplicated markup.

That duplication is the cost of the layout. Editing a project entry or an answer means editing both blocks, and nothing checks that the two stay in step: both blocks currently hold ten project entries and five Q&A items, matched by hand.

Because `main.js` loads at the end of `<body>` and the English block is the one marked `active` in the markup, a returning Russian reader can see English content for a moment before the saved language is applied.

Presentation sits in `assets/style.css` (755 lines): custom properties for the near-black background, cyan and violet accents, a `--cut` corner treatment, three font roles (Chakra Petch, Inter, JetBrains Mono, fetched from Google Fonts). `assets/hex-grid.svg` and `assets/carbon.svg` are background patterns, `assets/favicon.svg` is the tab icon, and `og-image.png` backs the `og:` and `twitter:` preview tags.

## Build

There is no build. The repository is the site, and GitHub Pages serves it from the branch root. To preview locally, open `index.html` directly or:

```
python -m http.server 8000
```

## Notes

The `og:url` and preview image URLs are hardcoded to `https://ionshieldquad.github.io/resume/`, so a copy served from another path keeps pointing at that origin.

Resume content is prose in the HTML. The test counts and ADR counts quoted in the project entries are hand-maintained text, not read from the projects they describe, and the private-code entries say so on the page.
