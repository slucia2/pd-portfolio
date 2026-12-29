# Changelog

Major versions of samlucia.com and the design calls behind them. Newest first.

## About page: 3D shelf (Dec 29, 2026)

- The headline runs across the top on two lines. The bio starts with one bold sentence and lighter paragraphs after it, the same roles as the home header. Sam's wording is unchanged.
- The flat record player and bookshelf drawings are now one 3D shelf. Pick a book and it slides out, turns and stands face out. Pick a record and the sleeves swap and the disc flips on the turntable. Play drops the arm and spins it at 33 rpm. Drag (or swipe sideways on a phone) to look around.
- Easter egg: Sam's two cats. Lilly (orange) pops up behind the turntable when the music plays. Elli (black) walks out from behind and across the front after your first pick, or when the page sits still for 5 seconds. Clicking the succulent calls them, clicking a cat gets a reaction. Hover or tap shows a cat's name (`offClock.cats` in about.ts). No walking with reduced motion.
- Browser tab titles use | instead of a dot, on every page.
- Sleeves and covers are plain typographic designs in the site's muted colors, not the real cover art.
- The 3D code (three.js, about 140KB zipped) only loads on About, and only when the shelf comes near the screen. A still picture (`public/images/about/shelf.webp`) shows until then, and stays if WebGL is off. The buttons and music work either way.
- Every object is a real button, so keyboard and screen readers get all of it. Reduced motion swaps things in place, with no spinning.
- Scene: `site/src/scripts/shelf-scene.ts`, cats in `shelf-cats.ts` (fur colors are the `--c-cat-*` tokens). State, captions and buttons: `site/src/components/about/Shelf.astro`. Copy: `site/src/data/about.ts`.

## v2.4: ScamRanger case study (Dec 29, 2026)

- Rebuilt on the shared case study layout from Figma version C (389:2). Same URL. Purple (`indigo`), matching the home card.
- The order follows the work: audit, onboarding, design system, iPhone and Android, home, Learning Lab, then what I'd change next.
- Slides are gone. The scam timeline, onboarding paths, annotated audit screen, token layers and tables are page elements now, with real product screens beside them.
- New `CasePhone.astro`: a phone screen with rounded corners, no device frame, and a caption.
- Rows of small screens scroll sideways on phones instead of shrinking.
- The old page is on the `v1-live` branch.

## MyIntake on the new case study layout (Dec 29, 2026)

- Rebuilt on `Case.astro` in the app's own green (`--c-card-green`) and cut down: interview findings and what each led to, requirements, what got cut, the visit journey, key screens, the AI build and the result.
- Motion: a hero video of the patient-to-clinic flow, two screens that scroll inside their frame (`CaseScroll.astro`) and two short recordings (`CaseVideo.astro`, plays only on screen). All of it stays still with reduced motion.
- Removed: market research cards, the study list, jobs to be done and the embedded live pages. The old page is on the `v1-live` branch.
- The $3.5B and 1.5M stats are gone. They were credited to a 2005 paper that doesn't look like their source.

## v2.3: IA and Navigation case study (Dec 29, 2026)

- The Site Architecture page is rebuilt on the shared case study layout and renamed "IA and Navigation". Same URL, `/work/site-architecture/`. A blue Sam picked (`--c-card-blue`), chosen to balance with the magenta and indigo cards, replaces the slate, on the page and its home card.
- The IA work leads: audit, research, migration, and how pages were placed. The navigation follows, then the last-minute rebrand and the device versions.
- The research shows its work: 2023 page views by site with keep, merge and cut calls, card sort results in six groups, and three versions of the site map. All redrawn as page elements, no slides.
- Fact fix: 7.85M page views is a 2023 number, not 2024.
- The three nav levels are interactive (`NavLevels.astro`): pick a level, or open Customer support and Accounts on the mockup itself.
- Fact fix: the old page said 3,500 of 9,000 pages was 62%. It now says 3,500 pages with viewership, no percentage.
- Home card: new title, blue, and 7.85M pageviews (was 7M).
- New `tint` tone in `CaseSection.astro`, a light wash of the page color.
- The old page and its images are on the `v1-live` branch.

## Copy email (Dec 29, 2026)

- The email row in the "Let's work together" menu and the contact button now copy the address and say so, instead of opening a mail app. If the browser blocks copying, they open an email like before.
- One component does both: `site/src/components/ui/CopyEmail.astro`.

## Fix: page load in Safari and on iPhone (Dec 25, 2026)

- In Safari the star sat still for 8 seconds, then the page appeared all at once. The intro script could run before the stylesheets loaded, failed on an empty motion token, and only the safety net showed the page. It now waits for the CSS, and if anything fails the page shows right away.
- The star scales with the screen: about 55px on an iPhone, 72px from tablet up. Same timing and motion as desktop.

## Favicon fallbacks (Dec 25, 2026)

- The blue logo spark is now the favicon everywhere, not just in browsers that read SVG icons. Added `favicon.ico` (32px) for older browsers and anything that asks for `/favicon.ico` directly, and `apple-touch-icon.png` (the spark on white, 180px) for iPhone home screens and bookmarks.
- All three layouts link the ICO, SVG and touch icon.

## Link preview (Dec 25, 2026)

- Pasting samlucia.com into LinkedIn, iMessage or Slack now shows the site header instead of a blurry ClaimRunner icon. The site had no preview tags, so LinkedIn was picking an image off the page.
- The image is `site/public/og-image.png`, a 1200x630 capture of the real home header without the menu button, briefcase icon and clock. Retake it if the header changes.
- Tags live in `site/src/components/ui/ShareMeta.astro` and all three layouts use it. Each page keeps its own title and description.
- The home page title and description (link previews and Google) are written for search: name, product designer, Seattle, then where Sam has worked and the master's at UW.

## v2.2: Enterprise Permissions case study (Dec 25, 2026)

- Rebuilt on the new design system from Figma version G (344:2). First page on the shared case study layout: `Case.astro`, `site/src/components/case/`, `site/src/styles/case.css`.
- Magenta opening with the project name, one plain sentence and the screen recording (pause button, no autoplay with reduced motion).
- Metric cards up top: 0 IT tickets, 3,000+ pages in the first month, under 50 groups. The close is before and now rows.
- Key screens at full width. The group detail screen is redrawn in Figma with sample text. The page permissions screen is a frame from the recording.
- The old page is on the `v1-live` branch.

## v2.1: page load (Dec 25, 2026)

- The home page now loads in the cadence of drewhansen.design, measured from the live site: headline word by word, 90ms apart, with the text, chips, location and Selected work coming in alongside its last words, each rising with a light blur over 700ms (Drew's is heavier: 10px and 900ms).
- First visit in a tab: the spinning star stays. "Hi, I'm Sam" arrives and leaves word by word, then the star lands in the logo at about 2s, and only then does the page start arriving. Settled by about 3.1s.
- Later home page loads skip the star and play only the page build-up. The back button, section links and reduced motion show the page right away.
- Any click, key or scroll skips the intro.
- Timing lives in `reveal.css`, the motion tokens and the constants in the intro script in `Site.astro`.

## v2: new home page (Dec 11, 2026)

Shipped from the `redesign` branch (PR 4).

### Getting the old site back

- v1 (the cartridge/RPG site) is saved as the `v1-live` tag and the `v1-live` branch.
- Vercel builds the branch as a preview, so the old home page stays one click away.
- To look at it locally: `git checkout v1-live`, then `cd site && npm install && npm run dev`.

### What changed

- New home page on a token-based design system. Tokens in `site/src/styles/tokens.css`, all home copy in `site/src/data/home.ts`.
- Section order follows the Figma "Hero v7" frame: header, Selected work, a short About block, Experience (with Education), Designed and built, contact.
- Header: statement on the left, a lead and a grey line on the right, company chips and Seattle local time underneath. Built from Sam's reference screenshots after several rounds of options.
- Selected work cards in each client's color with real client logos.
- Experience and Education as click-to-open rows.
- About page rebuilt in the new system: a short bio at the live site's length, with the record player and bookshelf beside it (they stack on small screens).
- Footer: copyright and Seattle, links to Work, About, Resume, LinkedIn and GitHub.
- "Let's work together" menu: Email, LinkedIn, GitHub, Resume (PDF without the phone number).
- Once-per-session star intro on the home page. Skipped for reduced motion and on any click or key.
- Page transitions are a quiet crossfade (old page fades out, new page fades in with a slight rise). Replaced the white swipe. Instant for reduced motion.
- Favicon is the blue logo star.
- Case study pages still use the old layouts. Porting them is a separate project.

### Design decisions

- Quiet, clean, work-first. Real screenshots carry the page. No themes, game styling or decorative illustration.
- Inter only. Display styles share one weight (600). The logo is the only expressive piece: ink wordmark, blue star. The star appears only in the logo.
- No name or "product designer" in the header, since the logo already says it. One bold sentence at most.
- Generous space before Selected work so the work doesn't feel aggressively present.
- Body links are quiet ink with a grey underline, not blue, so the intro doesn't pull the first click. The menu button stays neutral.
- Work cards: client colors with white text. Enterprise Permissions is pink. Metrics only on the feature card. T-Mobile shows its T mark. All-blue, pastel and dotted-meta versions were rejected.
- The briefcase icon before the company chips jumps to Experience.
- Header goes single column below 58rem so tablets don't get a cramped two-column statement.
- "How I work" is off the page (it read generic). The AI and story sections are draft slots that render nothing in production until Sam writes them.
- Fact fix: Site Architecture went from 9,000 to 3,000 pages, which is 67% fewer (was 68%).
- The style guide page is dev only, and the unused explorations page is deleted.

### Quality checks at ship

- No overflow at 360, 768 and 1440 px wide.
- All text at least 5.28:1 contrast.
- Visible keyboard focus everywhere. Menu and accordions work by keyboard.
- No drafts, placeholders or broken links in the production build.

## v1: cartridge site

The original game-styled portfolio. Saved as `v1-live`.
