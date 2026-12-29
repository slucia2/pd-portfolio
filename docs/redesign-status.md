# Home redesign: status and handoff (Dec 8, 2026)

Read this with `CLAUDE.md` before changing anything. This file covers the work done in the claude.ai chat so a Claude Code session can pick it up.

## Start here (Dec 10 handoff)

**Dec 24, case studies:** Enterprise Permissions is rebuilt on the new shared layout (see CHANGELOG). IA and Navigation (the old Site Architecture page, same URL) followed on Dec 29. ScamRanger comes next, once its Figma design is settled. ScamRanger will need a phone frame option in `CaseFigure.astro`.

**Dec 29, About:** the record player and bookshelf are now one 3D shelf, and the title runs across the top (see CHANGELOG). Waiting on Sam's review.

**Dec 25, page load (shipped):** load sequence follows drewhansen.design, spinning star kept (Sam's ask). Home only; About and case studies are untouched. Details in CHANGELOG.

**Dec 11: ship prep.** Style guide is dropped from production builds (astro.config.mjs), the unlinked /explorations/fresh page is deleted. Fresh review passed the 360px, contrast, focus and production-output checks; fixed the clipped work card focus ring, the cramped two-column header at tablet width (breakpoint 44rem to 58rem), the squeezed Rangers AI logo in Experience, and two token gaps (pill radius, card ink). Open copy questions for Sam: "Founding designer" on the ClaimRunner build card vs "Co-founder, product design"; "RangersAI" chip vs "Rangers AI" elsewhere; the one "&" in the copy. Branch pushed with v1-live; PR to main is open, not merged.

**Dec 11, later:** About was unlinked. Added a short About block under Selected work (copy taken from the approved About headline and first intro sentence, `aboutTeaser` in home.ts) with "More about me", and About as the first item in the "Let's work together" menu. Favicon is the blue star (`public/favicon.svg`) on every layout.

**Dec 11, About page:** cut to the live site's length (headline plus four short paragraphs, Sam's wording, the small claims and medical intake lines dropped at his request). "At a glance" is gone. Bio left, record player and bookshelf right as a split; they stack on small screens. About is not in the menu (Sam: doesn't make sense there); the home About block links to it.
Footer: "© year Sam Lucia" and "Seattle, WA" without the dot, no "Built in Astro", links to Work, About, Resume, LinkedIn, GitHub. Cut "Completing a task..." from the About bio.

Header is the only open design thread. Everything below this section is history.

**Where it stands**
- Branch `redesign`, nothing pushed. Header built for real (Dec 10, from Sam's screenshots): statement left; right 28rem column with a semibold lead and a grey line; under them a row of logo chips (@ ClaimRunner, RangersAI, T-Mobile, UW; `intro.places` in home.ts) left and Seattle plus live Pacific time right. No buttons (the nav has "Let's work together"). Spacing follows Sam's screenshot, not the work grid.
- Type is Inter only; the logo is ink with a blue star. Manrope is no longer loaded.
- Dec 10 evening: one type system. Roles are documented at the top of the type section in tokens.css and shown at /styleguide (dev only). One display weight (600) everywhere, statement included. About title and intro use the same roles as the home header. The @ before the chips is a briefcase icon that jumps to Experience.
- Case studies are still the old system (Space Grotesk, Silkscreen, Helvetica, mono). Porting them to these roles is the next big step. About copy cuts are proposed to Sam and not applied.
- Next: Sam's call on what comes next. Experience section and How I work rewrite are the other open items.

**Sam's standing header rules**
- No name and no "product designer" (the logo has his name).
- Bold one sentence max. Not too much to read.
- Generous space before Selected work; the work shouldn't feel "aggressively present".
- Match the site's fonts and style. Use the full width when adding details like Seattle.
- Wants it less generic: start from his references, use a box where an image is needed.

**Rejected header directions (don't bring back)**
- 47px bold Jenny/Drew statement ("huge for text"); splits with a heavy right column; key-facts block; boxed profile card; side link list.
- Conventional A/B (statement with name; name/role/bio): didn't match site style.
- Round 2: statement + meta row, editorial one-row, two columns with local time.
- Round 3: route line, Figma-style annotated phrases, status bar, taller header: "drifting towards more generic".

**Other rules from Sam**
- Never change the work cards without his explicit OK.
- No AI copy until he has something real to say. "How I work" is removed; a `story` draft slot (dev only) waits for his writing.
- Every proposal goes through one independent reviewer subagent before Sam sees it. Keep threads short; batch rounds.

**After Sam picks a header**: fold it into Intro.astro and home.css with tokens, delete the panel option markup and `dev-options.css` header rules, update CLAUDE.md's "Jenny Wen bio format" line (needs Sam's OK), then the ship checklist in Open items 7 and 8.

## Where things are

- Branch `redesign`. Main is untouched; `v1-live` tags the old cartridge site (local tag, push it with the branch).
- Nothing is pushed yet. First push from Sam's machine: `git push -u origin redesign && git push origin v1-live`.
- Vercel deploys with root `site`. Pushing the branch should give a preview URL; then open a PR to main. Don't merge; Sam merges.
- Run locally: `cd site && npm install && npm run dev`, then localhost:4321.

## What's built

- `/` is the new home. Section order follows Figma v7 (file `Y9Z2r5LRSsVMd7JC37aJ1N`, node 254:259):
  intro, Selected work, Experience (with Education), AI slot, How I work, Designed and built, contact.
- `/explorations/fresh/` is a from-scratch comparison page (static HTML in `site/public/explorations/fresh/`). Not linked. Delete before launch.
- About and case study pages still use the old layouts. Porting them is a separate project.

## Design system

- Tokens: `site/src/styles/tokens.css`. Base styles: `base.css`. Home layout: `home.css`.
- Type: Manrope (heavier, 800) only for section headings, work card titles, the contact line and the intro greeting. Inter for everything else, including metrics, labels and names inside lists. Sam found mixed fonts inside a section jarring, so keep to this rule.
- Color: logo blue `--c-brand` (#1f79fa) for the logo, star, focus rings and selections. `--c-brand-ink` (#165fcc) for blue text. Links in body copy are quiet ink with a grey underline, not blue (Sam didn't want the intro pulling the first click).
- Work cards follow Sam's reference (Sam's Club / Tinder / North Face style): each card in the client's color (T-Mobile pink for Enterprise Permissions, slate, indigo; Sam found the darker muted set too dark), white text, real client logo on top (no fake text wordmarks), no dot texture, no meta line with middle dots. T-Mobile shows only its T mark until Sam provides the official wordmark file. Metrics only on the feature card. Sam rejected an all-blue card set, pastel cards with dark text, and dotted meta lines.
- Experience: compact rows (logo, name, role, dates). Hover with a mouse, or click/tap, opens the summary and a link to the company site. Education is the last row of the same list (University of Washington, M.S. expected 2027, B.S. 2023).
- Components: `site/src/components/ui/` (Logo, Screenshot covers, Selection, Hat, SectionHeading, InlineText) and `site/src/components/home/`.
- Logo: `ui/Logo.astro`, inline SVG from Figma node 262:2. The star is its own group (`.logo__star`).

## Behavior

- Intro (home only, smoothed Dec 9): one continuous Web Animations timeline (2.1s, faster spin; greeting fades out before the glide; sections wipe in top to bottom). The star spins in with "Hi, I'm Sam", keeps drifting instead of stopping, then glides into the logo star; sections start rising in during the glide, so there's no blank beat after landing. Once per browser session, skipped for reduced motion, click or any key skips. Dev-only "Replay intro" button bottom right.
- "Let's work together" opens a menu: Email, LinkedIn, GitHub, and Resume once `site/public/resume.pdf` exists (detected at build).
- AI section is a draft slot: dashed card in dev, renders nothing in production until `ai.draft` is false and `ai.body` has text.

## Content

- All home copy in `site/src/data/home.ts`. Résumé facts come from Sam's "Resume Bases" artifact (Product Design Base), not Google Drive.
- How I work bodies are a DRAFT written from Sam's v7 lines. Sam to rewrite.

## Open items

0a. Done (Dec 8): Enterprise Permissions card is pink (`--c-card-magenta`). Yellow option, `data-ep` CSS and the dev toggle are gone.
0d. Header and footer (Dec 9): fresh-eyes review said the intro outranked nothing and floated loose. Dev panel "Header" option compares Current (run-in lead), A Statement lead (lead in the display font, body smaller), B Quiet bio, C Split (lead left, body right), D Split with side links (intro left, vertical Work, About, Resume, LinkedIn, GitHub, Email list right; Sam's idea), E Split with a small profile card right (status, Now, Before, Studying, Based in, Resume/LinkedIn/Email; `profile` in home.ts). Sam leans split. Dec 9 rework after Sam's notes (left too heavy, card badly structured): D and E are now an even 1:1 split, the lead alone on the left, the supporting paragraphs on the right, then D adds a short link row and E a few unboxed at-a-glance facts (Open to, Based in, Studying, plus Resume, LinkedIn, Email). Heading tracking eased to -0.02em (word spaces were collapsing). Footer shortened to a heading, one line, and one row of actions (button, resume, LinkedIn, GitHub).
0c. Logo match (Dec 8): the star stays in the logo only (it's an AI nod), never repeated on the page. Decided: display type is heavier (`--fw-display` 800, `--tracking-display` -0.035em), corners are the middle step (8/14/28px), menu button stays neutral (blue there pulled too much attention). Heading font (Dec 9): Manrope, picked by Sam over Jakarta, Figtree, Rubik and others (installed with fontsource). Still in the dev-only "Style options" panel (`src/styles/dev-options.css`): header layout and quiet blue accents. No blue on the contact line. Delete the panel and that file once Sam picks.
0b. How I work: back to Sam's v7 lines minus the résumé numbers. Sam may rewrite as fuller prose; my earlier prose draft read too AI.
0. Positioning: Sam has an external content and positioning audit (saved in the claude.ai project as `claude/positioning-audit-2026-12.md`). It's context for headline, CTAs, capabilities, project order and SEO. Not applied yet; evaluate it critically, don't implement wholesale.

1. Intro (Dec 9): Sam's intro is in (Master's line moved out; it fits the About page), larger type on a wider column so the short intro fills the header, with the opening sentence set heavier in full ink (`intro.lead`). ClaimRunner stays first. Footer is Sam's new "Working on a complex product or problem?" block with a "Let's work together" button (mailto) and a "View resume" link that appears once the PDF exists.
2. Resume PDF (Dec 9): added Sam's version without the phone number as `site/public/resume.pdf`. It shows in the menu and the footer. Menu label is "Resume" (no accents).
3. How I work: Sam to rewrite the draft prose in his words.
4. Experience section: Sam says "not terrible" but doesn't love it. Worth another pass.
5. Covers: reusing the live site's compositions for now. Later idea Sam liked: Figma-style selection boxes over real screenshots with an outcome tag (`ui/Selection.astro` and `Shot.select` are ready for it).
6. Page transitions: smooth crossfade with the logo staying put, and the star spins only if a page is slow. Add when case studies move to the new layout (both pages must share it).
7. Before the PR: run a fresh-eyes review against this checklist and fix what it finds:
   responsive down to 360px, AA contrast and visible focus, consistent type and spacing, no placeholder content in a production build, copy follows the writing rules.
8. PR description should list the small calls made along the way (see commit messages on this branch).


### Dec 9, later: header and intro reworked with review
- Header options A, B, C, D and the old E (links, key facts, profile card) were removed at Sam's request. The dev panel offers Current and "E. Statement and bio (Jenny/Drew style)".
- New E follows jennywen.ca and drewhansen.design: one left column, the lead as a bold display statement (`--fs-display`), then Sam's two paragraphs as lighter body (`--fs-lg`, ink-2, `--measure-bio`). Reviewed by independent subagents against measured captures of both references.
- Intro animation runs strictly in order: one spin in with the greeting, the greeting fades out, a brief pause, then the star makes one full turn while travelling straight to the logo and stops on landing, then the page fades in. About 2.6s. Frame-sampled by a reviewer: lands within 0.01px, skip and reduced motion clean, 8s safety net so the page never stays hidden.
- Dec 9, round 3: Sam rejected the large-statement E as "huge for text". Replaced with two research-sized options (dev panel): F compact single column and G split. Lead 24px Manrope bold, body 18px at 1.6, bio measure 36rem (58 to 66 characters a line, within Baymard's 50 to 75), paragraph gap sp-6. Reviewed against the research; open point: "Selected work" (36px) is larger than the 24px lead.
- Experience rows are click-to-open accordions (hover no longer opens them).
- Header parked (Dec 9) at Sam's request. F reads well but leaves odd empty space on the right at desktop width. Revisit later; current default stays until then.
- Dec 10: header back to the current run-in layout, sized down after outside feedback (too much to read, too much bold, font too big): intro 18 to 20px at `--measure-bio`, only the lead sentence emphasized (medium weight, full ink), "Lately" line moved to About only. F/G and the header switcher removed. Reviewed.
- Dec 10: About page rebuilt in the new system (`components/about/`, copy in `data/about.ts`, Sam approved the copy Dec 9). Record player and bookshelf restyled as quiet line drawings, still interactive. Audio kept as on v1. Reviewed.
- Dec 10: Sam wants a conventional portfolio header. Survey of 14 portfolios: nobody bolds a whole sentence. Two dev-panel options built and reviewed: A (statement line with name, grey subline) and B (name, role line, short bio). Copy marked PROPOSAL in home.ts until Sam OKs it. Work cards untouched (Sam: don't change them without explicit OK).
- Dec 10: "How I work" removed from the home page (generic). A `story` draft slot replaces it; Sam writes it. AI piece on hold until Sam has something real to say.
- Dec 10, header round 2 (dev panel, reviewed): no name or "product designer" in the header (logo has it), one more spacing step before Selected work. Options: 1 statement + 4-column meta row (labels Now/Before/Based in/Open to need Sam's OK), 2 editorial lead with one bold phrase + one detail row, 3 two columns on the work grid with Seattle local time.
- Dec 10, header round 3 (dev panel, reviewed): header owns more of the first screen (min-height clamp(22rem, 50vh, 32rem)) so the work comes in calmer. Options: 1 two columns with Seattle local time, 2 route line T-Mobile to ClaimRunner to open to, 3 annotated statement (Figma-style selection tags, screenshot peek on hover/focus). Status-bar take dropped by review.
- Dec 10, header round 4 (dev panel, one reviewer): versions modeled on Sam's four references (r1 Grok, r2 Calendly, r3 Stripe, r4 Titan), boxes for images, headline "Helping people navigate systems they aren't experts in." Round 3 options removed. See "Start here" above.
