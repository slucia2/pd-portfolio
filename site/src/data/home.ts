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

export const intro: Inline[][] = [
  [
    "Currently, I'm co-founder and design lead at ",
    { text: 'ClaimRunner', href: 'https://www.claimrunner.ai/', external: true },
    ', an AI guide for small claims court. Before that, I was a product designer and analyst at ',
    { text: 'T-Mobile', nowrap: true },
    ', where I helped bring our internal platform, Magenta Pulse, to life for every employee (',
    { text: 'permissions', href: '/work/enterprise-permissions/' },
    ', search, HR tools, and commissions).',
  ],
  [
    "I'm a loving critic, good at motivating people and building the tools and processes that help them do more. Lately I'm thinking more about Human-AI teaming, how to stay smart and still procedurally effective.",
  ],
];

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
  /** Card fill: deep brand blue, soft brand tint, or plain white. */
  tint: 'brand' | 'soft' | 'plain';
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
    tint: 'brand',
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
    tint: 'soft',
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
    tint: 'plain',
  },
];

export interface ExperienceItem {
  org: string;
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
    logo: { mark: 'CR' },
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

export const process: ProcessStep[] = [
  {
    hat: 'Research',
    hatColor: 'blue',
    title: 'Find the real problem',
    body: "Sit with the people who run the process. Interviews, surveys, card sorts. 39 people sorted T-Mobile's intranet.",
  },
  {
    hat: 'PM / Ops',
    hatColor: 'purple',
    title: 'Write it down',
    body: 'Requirements, rules, edge cases. I built an Airtable intake that handles 40+ requests a week.',
  },
  {
    hat: 'Design + build',
    hatColor: 'yellow',
    title: 'Design it, then build it',
    body: "Figma when it's cheaper, code when it's truer. React, Supabase, Claude Code, Cursor.",
  },
  {
    hat: 'QA',
    hatColor: 'green',
    title: 'Ship it and check it',
    body: 'Design QA, training, follow-up. My QA workstream logged 50+ defects before launch.',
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
  heading: "Let's build something people can actually get through.",
  email: 'samuel.d.lucia@gmail.com',
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/samlucia' },
    { label: 'GitHub', href: 'https://github.com/slucia2' },
    // Résumé: add { label: 'Résumé', href: '/resume.pdf' } once the PDF is in public/.
  ],
};
