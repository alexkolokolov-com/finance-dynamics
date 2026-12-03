# Project architecture

- Use the accent-on-dark token for accent text on dark surfaces, keeping the standard accent on light surfaces so both remain readable.

- Initialize the site Metrika counter only in index.html, keeping the informational cookie notice independent of analytics loaders and goal helpers, to avoid duplicate counter initialization.
- Use the same scoped legal-document layout for the offer and Markdown legal pages; change presentation without rewriting legal source text.

- Keep book-page editorial content in src/data/book.ts, sourced from the author's manuscript; do not serve the manuscript or invent purchase links, so unpublished content stays private.
- Register public pages as direct imports and literal Route entries in src/App.tsx so the existing sitemap and prerender scripts discover them automatically.
- Keep Plan2027 source content and calculation rules in src/data/plan2027.ts, with programme tabs and calculator in focused components so presentation stays separate from testable offer rules.
- Use usePageMeta for page metadata and the shared SiteHeader/Footer for public pages to preserve site-wide navigation and search conventions.
- Keep HR webinar offer facts and programme in src/data/hrWeb.ts and the embedded GetCourse form in a focused component so offer rules stay testable and widget loading stays independent of page layout.
- Reuse CardAbout for the HR webinar author section with page-specific heading, quote and optional facts overrides, so the portrait and presentation stay shared without changing credentials on other pages.
- Draw translucent decorative line-art as fully opaque strokes inside one group whose opacity is applied once to that group, so crossing lines never stack into darker patches; keep such a mark as a component in the page's tree (e.g. src/components/hrweb/WellbeingSprout.tsx) rather than a standalone asset so it inherits theme color and scales with its block.
- Keep the registration checklist line-art in a focused component behind the gift text, isolated from the external GetCourse widget so decoration cannot interfere with form controls.
- Set page-specific social images through usePageMeta using absolute published asset URLs; restore previous image tags on unmount so route images do not leak into other pages, and let the existing prerender pipeline capture them for static hosting.
- Keep /book2 landing copy verbatim in src/data/book2.ts from the author's brief: do not reword, add sections or invent facts; PREORDER_URL and CHANNEL_URL are constants there (preorder stays an anchor until a real payment link arrives). /book stays untouched; the two pages share only style.
- Serve the single site typeface from self-hosted files in public/fonts via /fonts/fonts.css linked in index.html (no font CDN, no @fontsource packages), so pages make no third-party font requests; fonts.css keeps only families still referenced by code.
- Style call-to-action buttons on public pages with the shared btn-primary / btn-primary-inverse / btn-accent / btn-secondary classes from src/index.css (plain a/button elements, no size, font, radius or colour utilities on them), so shape and size stay identical site-wide; closed pages and /book-3 keep their own buttons (HeroProfit opts in via unifiedButtons).
- Vertical padding of non-first sections on public pages uses only three steps (py-12/16/24 on phones, md:py-16/24/32 from 768 px); shared blocks reused by closed pages opt in via a prop (CardAbout unifiedSpacing), so closed pages keep their spacing.
- Render ExpertPhotoBadge text once and switch its stacked/single-pill layouts with the .expert-badge media rules in src/index.css; only the home page passes withH1 (second line, badge becomes the page H1), so every page keeps exactly one H1.
- When a heading's visual form is not plain text (icon instead of a letter, animated word), keep the real phrase in a single sr-only H1 and render the visual as an aria-hidden sibling carrying the former H1 classes plus tracking-tight, so prerendered HTML reads correctly and the look is unchanged.
- Keep consultation stage cards in src/data/consultationStages.ts (home shows all, /consultations the first three) so the same text is never typed twice.
- Emit price schema.org JSON-LD through useJsonLd with a builder exported next to the page's price data in src/data (consultations, calculatorTariffs, lectureFormats), so markup numbers always equal the numbers the cards render.
