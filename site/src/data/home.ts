/**
 * Home page content. Sam's words; edit copy here, not in components.
 * Source: Figma "Hero v7 · Jenny format, your notes" (node 254:259), Dec 2026.
 */

/** A run of text, optionally a link. Lets the intro carry inline links without HTML strings. */
export type Inline =
  | string
  | { text: string; href: string; external?: boolean }
  /** Keeps a phrase on one line, e.g. so "T-Mobile" never breaks at its hyphen. */
  | { text: string; nowrap: true };

export const site = {
  name: 'Sam Lucia',
  title: 'Sam Lucia, product designer',
  description:
    'Sam Lucia is co-founder and design lead at ClaimRunner. Before that, product designer and analyst at T-Mobile on Magenta Pulse.',
  location: 'Seattle, WA',
};

/**
 * Intro: `lead` is the opening sentence, set heavier in full ink as the start of the first paragraph.
 * `paragraphs[0]` continues that paragraph; the rest are their own paragraphs.
 */
const claimRunnerLink: Inline = { text: 'ClaimRunner', href: 'https://www.claimrunner.ai/', external: true };

export const intro: {
  lead: Inline[];
  paragraphs: Inline[][];
  /** Header variations r1 to r4 (after Grok, Calendly, Stripe, Titan), dev "Style options" panel only. Never in production. */
  header?: {
    /** Sam's own phrase from the lead, as the big statement. */
    headline: string;
    /** The lead's first half, as its own line. */
    from: string;
    /** paragraphs[0] trimmed to the two roles. */
    roles: Inline[];
    /** Small line above the statement: a strong word, a rule, then quiet text. */
    eyebrow: { strong: string; text: string };
    /** Small tag and line above the statement. */
    now: { tag: string; text: string; href: string };
    /** Under the buttons. */
    note: string;
    buttons: { primary: { label: string; href: string }; secondary: { label: string; href: string } };
    /** Stats row: work card metric values to show, in order. */
    stats: string[];
  };
} = {
  lead: [
    'From managing ',
    { text: 'enterprise permissions', href: '/work/enterprise-permissions/' },
    " to filing a small claims case, my work is about helping people navigate systems they aren't experts in.",
  ],
  paragraphs: [
    [
      "I'm co-founder and design lead at ",
      claimRunnerLink,
      ', an AI guide for small claims court. Before that, I was a product designer and analyst at ',
      { text: 'T-Mobile', nowrap: true },
      ', helping bring Magenta Pulse to life for over 150,000 employees and later working on the systems behind commission payouts.',
    ],
  ],
  // Header variations (dev panel only). Sam's wording, trimmed, unless marked PROPOSAL.
  header: {
    headline: "Helping people navigate systems they aren't experts in.",
    from: 'From managing enterprise permissions to filing a small claims case.',
    roles: [
      'Co-founder and design lead at ',
      claimRunnerLink,
      ', an AI guide for small claims court. Before that, product designer and analyst at ',
      { text: 'T-Mobile', nowrap: true },
      '.',
    ],
    eyebrow: { strong: 'ClaimRunner', text: 'Co-founder and design lead' },
    // PROPOSAL, needs Sam's OK: the tag word "Now".
    now: { tag: 'Now', text: 'Co-founder and design lead at ClaimRunner', href: 'https://www.claimrunner.ai/' },
    note: `${site.location} · Open to product, design, and consulting work.`,
    buttons: {
      // PROPOSAL, needs Sam's OK: the button label "See my work". "View resume" is the contact menu's label.
      primary: { label: 'See my work', href: '#work' },
      secondary: { label: 'View resume', href: '/resume.pdf' },
    },
    stats: ['150K+', '67%', '3,000+'],
  },
};

export interface Metric {
  value: string;
  label: string;
}

/**
 * A Figma-style selection drawn over a screenshot: box position in % of the image,
 * a layer name above it, and an outcome tag below it (Sam's résumé wording).
 */
export interface Selection {
  x: number;
  y: number;
  w: number;
  h: number;
  layer: string;
  tag: string;
  /** Which edge the tag lines up with. */
  align?: 'left' | 'center' | 'right';
}

export interface Shot {
  src: string;
  alt: string;
  width: number;
  height: number;
  select?: Selection;
}

export interface WorkItem {
  slug: string;
  title: string;
  org: string;
  years: string;
  role: string;
  summary: string;
  metrics: Metric[];
  href: string;
  /**
   * Card image compositions, reused from the live site:
   * stack: three layered browser windows; image: one framed image; fan: three phones fanned out.
   * (Shot.select is kept for the Figma-style annotations once images are final.)
   */
  media:
    | { kind: 'stack'; front: Shot; detail: Shot; back: Shot }
    | { kind: 'image'; shot: Shot }
    | { kind: 'fan'; screens: [Shot, Shot, Shot] };
  /** Card fill: each case study in its own client color, white text on all. */
  tint: 'magenta' | 'charcoal' | 'indigo';
  /** Client logo shown at the top of the card, in white. Real logo files only. */
  client: { logo: string; name: string };
  /** First item renders as the full-width feature card. */
  feature?: boolean;
}

export const work: WorkItem[] = [
  {
    slug: 'enterprise-permissions',
    title: 'Enterprise Permissions',
    org: 'T-Mobile',
    years: '2024–25',
    role: 'Product designer',
    summary:
      'Access changes took days and a ticket to IT. I built a self-serve portal that put permissions with the content teams who actually needed them.',
    metrics: [
      { value: '150K+', label: 'employees on the platform' },
      { value: '3,000+', label: 'pages permissioned, month one' },
      { value: '100+', label: 'authors onboarded' },
      { value: '0', label: 'admin interventions needed' },
    ],
    href: '/work/enterprise-permissions/',
    media: {
      kind: 'stack',
      front: {
        src: '/images/enterprise-permissions/ep-home-stack-front.png',
        alt: 'Group Management table listing permission groups with type, member count, owner, and modified date',
        width: 2880,
        height: 1698,
      },
      detail: { src: '/images/enterprise-permissions/ep-home-stack-detail.png', alt: '', width: 0, height: 0 },
      back: { src: '/images/enterprise-permissions/ep-home-stack-back.png', alt: '', width: 0, height: 0 },
    },
    tint: 'magenta',
    client: { logo: '/images/logos/tmobile-t-white.svg', name: 'T-Mobile' },
    feature: true,
  },
  {
    slug: 'site-architecture',
    title: 'Platform Site Architecture',
    org: 'T-Mobile',
    years: '2023–24',
    role: 'Associate product designer',
    summary:
      'I simplified a 9,000-page intranet to 3,000 pages and cut the category tree by 37%. Grounded in 7M pageviews, a heuristic evaluation, and a 39-person card sort.',
    metrics: [
      { value: '67%', label: 'fewer pages' },
      { value: '37%', label: 'smaller category tree' },
    ],
    href: '/work/site-architecture/',
    media: {
      kind: 'image',
      shot: {
        src: '/images/explorations/v3/sa/hero2-frame.png',
        alt: 'Magenta Pulse navigation beside content journey steps and T-Nation section volume charts',
        width: 1336,
        height: 908,
      },
    },
    tint: 'charcoal',
    client: { logo: '/images/logos/tmobile-t-white.svg', name: 'T-Mobile' },
  },
  {
    slug: 'scamranger',
    title: 'ScamRanger',
    org: 'Rangers AI',
    years: '2026',
    role: 'Design consultant',
    summary:
      'Bank-distributed scam protection, redesigned for the people fraud targets. Audited the live app and rebuilt onboarding, home, and learning.',
    metrics: [{ value: '20+', label: 'screens audited & redesigned' }],
    href: '/work/scamranger/',
    media: {
      kind: 'fan',
      screens: [
        { src: '/images/scamranger/learn-hub.png', alt: 'ScamRanger Learning Lab', width: 402, height: 874 },
        { src: '/images/scamranger/home.png', alt: 'ScamRanger home with a scan button and a fake friends warning', width: 402, height: 874 },
        { src: '/images/scamranger/onb-paywall.png', alt: 'ScamRanger onboarding plan screen', width: 402, height: 874 },
      ],
    },
    tint: 'indigo',
    client: { logo: '/images/logos/scamranger.svg', name: 'ScamRanger by Rangers AI' },
  },
];

export interface ExperienceItem {
  org: string;
  /** One-line role for the collapsed row; defaults to the first role. */
  label?: string;
  /** Logo file in public/images/logos, or a two-letter mark when there's no logo file. */
  logo: { src: string; wide?: boolean } | { mark: string };
  current?: boolean;
  /** Exact phrase from summary to emphasize (the outcome). */
  highlight?: string;
  years: string;
  /** Most recent first. Multiple entries show a promotion path. */
  roles: { title: string; years?: string }[];
  summary: string;
  href?: string;
}

export const experience: ExperienceItem[] = [
  {
    org: 'ClaimRunner',
    logo: { src: '/images/logos/claimrunner.png' },
    current: true,
    years: '2026 – now',
    roles: [{ title: 'Co-founder, product design' }],
    summary: 'LLM-guided small claims filing, broken into 5 guided phases. Built the first signup funnel.',
    href: 'https://www.claimrunner.ai/',
  },
  {
    org: 'Rangers AI',
    logo: { src: '/images/logos/rangers-ai.svg', wide: true },
    highlight: 'ScamRanger onboarding from 15 to 8 steps',
    years: 'Apr – Jul 2026',
    roles: [{ title: 'Product design consultant' }],
    summary:
      'ScamRanger onboarding from 15 to 8 steps, a direct-to-consumer path, the first 60-component design system, and 20+ screens to WCAG minimums.',
    href: 'https://www.rangersai.com/',
  },
  {
    org: 'T-Mobile',
    label: 'Product designer & analyst',
    logo: { src: '/images/logos/tmobile.svg' },
    highlight: 'innovation finalist, 1 of 3',
    years: '2023 – 2026',
    roles: [
      { title: 'Product analyst, Commissions ops', years: '2025–26' },
      { title: 'Product designer, platform consolidation', years: '2024–25' },
      { title: 'Associate product designer', years: '2023–24' },
    ],
    summary:
      'Human approval gate for AI-generated validation rules (innovation finalist, 1 of 3). Permissions, IA, and navigation for a 150K-employee intranet. Airtable intake for 40+ weekly requests.',
  },
  {
    org: 'UW-IT',
    logo: { src: '/images/logos/uw.svg' },
    highlight: 'Cut content in half.',
    years: '2021 – 2023',
    roles: [{ title: 'Web designer' }],
    summary: 'Supervisors Hub, from 20 interviews and 120 surveys to CIO approval. Cut content in half.',
  },
];

export interface EducationItem {
  school: string;
  degree: string;
  detail: string;
  years: string;
  logo: { src: string };
}

/** From the current résumé (Resume Bases artifact, Product Design Base). */
export const education: EducationItem[] = [
  {
    school: 'University of Washington Information School',
    degree: 'M.S., Information Management',
    detail: 'AI and UX specializations',
    years: 'Expected 2027',
    logo: { src: '/images/logos/uw.svg' },
  },
  {
    school: 'University of Washington',
    degree: 'B.S., Informatics',
    detail: 'Human-Computer Interaction focus',
    years: '2023',
    logo: { src: '/images/logos/uw.svg' },
  },
];

/**
 * AI section: draft slot. Sam will write a short first-person opinion piece on AI
 * for people and technology. Renders only when PUBLIC_SHOW_DRAFTS=true.
 */
export const ai = {
  draft: true,
  heading: 'On AI',
  body: [] as string[],
};

/**
 * Story section: draft slot for a short story from Sam. Replaces "How I work" on the home page.
 * Renders only as a dev/draft placeholder (same gate as `ai`) until Sam writes it.
 */
export const story = {
  draft: true,
  heading: 'A short story',
  body: [] as string[],
};

/**
 * Nav call to action (v7: "Let's work together"). Opens a small menu.
 */
export const navCta = {
  label: "Let's work together",
  /** Shown in the menu automatically once this file exists in site/public/. */
  resume: '/resume.pdf',
};

export interface ProcessStep {
  hat: string;
  hatColor: 'blue' | 'purple' | 'yellow' | 'green';
  title: string;
  body: string;
}

/**
 * Sam's v7 lines with the résumé references (numbers, tool lists) taken out.
 * Sam may rewrite these as fuller prose.
 */
export const process: ProcessStep[] = [
  {
    hat: 'Research',
    hatColor: 'blue',
    title: 'Find the real problem',
    body: 'Sit with the people who run the process. Interviews, surveys, card sorts.',
  },
  {
    hat: 'PM / Ops',
    hatColor: 'purple',
    title: 'Write it down',
    body: 'Requirements, rules, edge cases.',
  },
  {
    hat: 'Design + build',
    hatColor: 'yellow',
    title: 'Design it, then build it',
    body: "Figma when it's cheaper, code when it's truer.",
  },
  {
    hat: 'QA',
    hatColor: 'green',
    title: 'Ship it and check it',
    body: 'Design QA, training, follow-up.',
  },
];

export interface BuildItem {
  name: string;
  kind: string;
  summary: string;
  href: string;
  external: boolean;
  image: string;
  alt: string;
  /** object-position for the cropped thumbnail */
  focus?: string;
}

export const builds: BuildItem[] = [
  {
    name: 'ClaimRunner',
    kind: 'AI startup · Founding designer',
    summary: 'LLM-guided small claims filing, 0→1, on a founding team.',
    href: 'https://www.claimrunner.ai/',
    external: true,
    image: '/images/explorations/v3/thumb-claimrunner.png',
    alt: 'ClaimRunner homepage: Small claims made simple',
    focus: 'left center',
  },
  {
    name: 'Easy Chinese',
    kind: 'Language app',
    summary: 'Visual flashcards + AI tutor.',
    href: 'https://easychineselearning-rosy.vercel.app/welcome',
    external: true,
    image: '/images/explorations/v3/thumb-easychinese.png',
    alt: 'Easy Chinese vocabulary library with a study assistant panel',
    focus: 'left top',
  },
  {
    name: 'MyIntake',
    kind: 'Health profile',
    summary: 'Shipped solo. 1st place, UW iStartup.',
    href: '/work/myintake/',
    external: false,
    image: '/images/explorations/v3/thumb-myintake.png',
    alt: 'MyIntake home with managed profiles and health alerts',
    focus: 'left top',
  },
  {
    name: 'Tanks!',
    kind: 'Browser game',
    summary: 'Retro 2D tanks on HTML Canvas.',
    href: 'https://tanksvscats-psi.vercel.app/',
    external: true,
    image: '/images/explorations/v3/thumb-tanks.png',
    alt: 'Tanks vs. Cats start screen',
    focus: 'center top',
  },
];

export const contact = {
  heading: 'Working on a complex product or problem?',
  body: 'I can help with enterprise products, information architecture, complex workflows, and new applications of AI. Open to product, design, and consulting work.',
  cta: "Let's work together",
  /** Shown only once this file exists in site/public/. */
  resume: { label: 'View resume', href: '/resume.pdf' },
  email: 'samuel.d.lucia@gmail.com',
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/samlucia' },
    { label: 'GitHub', href: 'https://github.com/slucia2' },
  ],
}
