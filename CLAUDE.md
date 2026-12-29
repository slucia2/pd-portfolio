# CLAUDE.md

Sam Lucia's product design portfolio (samlucia.com). Astro 5, lives in `site/`. Deploys on Vercel with root directory `site`.

## Git rules

- Never commit to or push `main`. Work on a branch, open a PR, Sam merges.
- `v1-live` tags the last version of the old (cartridge/RPG) site.

## Writing rules

Every word on the site is Sam's voice. Follow these for any copy, alt text, commit or PR text you write:

- Plain and direct. Casual, not corporate.
- No em dashes. Use a period, comma, colon or parentheses instead.
- No filler or corporate phrasing ("leverage", "passionate about", "drive impact", "seamless", "robust", "in today's world").
- Don't change Sam's wording beyond what's needed (typos, a fact fix, fitting a layout). If a line needs a real rewrite, propose it and ask.
- Intro is message-driven, not metric-driven. No year counts in the intro. Metrics belong in work cards and case studies.
- Facts to keep straight: 9,000 to 3,000 pages is 67% fewer. ClaimRunner title is "Co-founder, product design" (intro wording: "co-founder and design lead").
- Source of truth for résumé facts: Sam's "Resume Bases" artifact (Product Design Base), not Google Drive.

## Design direction

- Quiet, clean, work-first. The screenshots carry the page.
- No themes, paintings, pixel or game styling, decorative illustration, or grey skeleton mocks. Use real product screenshots from `site/public/images/`.
- Intro follows Jenny Wen's bio format: current role, previous role, areas as inline links, then a short paragraph on what Sam is good at and into.
- Lower sections stay calm: small section headings, quiet contact.
- Figma (file `Y9Z2r5LRSsVMd7JC37aJ1N`, frame 254:259 "Hero v7") is the reference for content and section order, not a pixel spec.

## Design system

- Tokens live in `site/src/styles/tokens.css`. Use tokens, never raw hex, px font sizes or one-off spacing in components.
- Type: Inter only (decided Dec 10). The logo is the only expressive face: ink wordmark, blue star.
- Shared components live in `site/src/components/ui/`. Home-specific sections live in `site/src/components/home/`.
- Case studies are moving to the new system one page at a time. Enterprise Permissions, IA and Navigation (`site-architecture.astro`), ScamRanger and MyIntake use `Case.astro`, `site/src/components/case/` and `case.css`; build the next ones from the same parts (Figma version G, 344:2, is the reference). Phone screens use `CasePhone.astro`. The others still use the old layouts (`Base.astro`, `CaseStudy.astro`).
- Quality floor on every change: works down to 360px wide, WCAG AA contrast, visible keyboard focus, respects reduced motion.

## Content

- All home page content lives in `site/src/data/home.ts`. Components only render it. To change copy, edit the data file, not the markup.
- Case study metadata lives in `site/src/data/cases.ts` (old system, still used by case pages).
- The AI section is a draft slot (`ai.draft = true`). It only renders when `PUBLIC_SHOW_DRAFTS=true`. Sam will write it as a short first-person piece.

## Status

See `docs/redesign-status.md` for where the home redesign stands, decisions made so far, and open items.

## Commands

```bash
cd site
npm install
npm run dev      # local dev
npm run build    # production build to site/dist
```
