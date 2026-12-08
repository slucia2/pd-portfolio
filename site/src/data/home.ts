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
    ', where I helped bring our internal platform, ',
    { text: 'Magenta Pulse', href: '/work/site-architecture/' },
    ', to life for every employee (',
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

export interface WorkItem {
  slug: string;
  title: string;
  org: string;
  years: string;
  role: string;
  summary: string;
  metrics: Metric[];
  href: string;
  /** Screenshot layout: one wide browser shot, or a row of phone screens. */
  media:
    | { kind: 'desktop'; src: string; alt: string; width: number; height: number }
    | { kind: 'phones'; screens: { src: string; alt: string }[] };
  /** Card fill, from the Figma v7 cards. */
  tint: 'yellow' | 'blue' | 'lavender';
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
      kind: 'desktop',
      src: '/images/enterprise-permissions/ep-home-stack-front.png',
      alt: 'Group Management table listing permission groups with type, member count, owner and modified date',
      width: 2880,
      height: 1698,
    },
    tint: 'yellow',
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
      kind: 'desktop',
      src: '/images/explorations/v3/sa/hero2-frame.png',
      alt: 'Magenta Pulse navigation beside content journey steps and T-Nation section volume charts',
      width: 1336,
      height: 908,
    },
    tint: 'blue',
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
      kind: 'phones',
      screens: [
        { src: '/images/scamranger/learn-hub.png', alt: 'ScamRanger Learning Lab' },
        { src: '/images/scamranger/home.png', alt: 'ScamRanger home with a scan button and a fake friends warning' },
        { src: '/images/scamranger/onb-paywall.png', alt: 'ScamRanger onboarding plan screen' },
      ],
    },
    tint: 'lavender',
  },
];

export interface ExperienceItem {
  org: string;
  years: string;
  /** Most recent first. Multiple entries show a promotion path. */
  roles: { title: string; years?: string }[];
  summary: string;
  href?: string;
}

export const experience: ExperienceItem[] = [
  {
    org: 'ClaimRunner',
    years: '2026 – now',
    roles: [{ title: 'Co-founder, product design' }],
    summary: 'LLM-guided small claims filing, broken into 5 guided phases. Built the first signup funnel.',
    href: 'https://www.claimrunner.ai/',
  },
  {
    org: 'Rangers AI',
    years: 'Apr – Jul 2026',
    roles: [{ title: 'Product design consultant' }],
    summary:
      'ScamRanger onboarding from 15 to 8 steps, a direct-to-consumer path, the first 60-component design system, and 20+ screens to WCAG minimums.',
    href: 'https://www.rangersai.com/',
  },
  {
    org: 'T-Mobile',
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

/** Nav call to action (v7: "Let's work together"). */
export const navCta = { label: "Let's work together", href: '#contact' };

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
