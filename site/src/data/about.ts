/**
 * About page content. Sam's words; edit copy here, not in components.
 * `aboutPage` is the new About page (approved copy, Dec 9). `shelf` and `albums` feed its
 * record player and bookshelf. `profile` and `interests` are only used by the old
 * AboutSection (archive/home-v1).
 */
import type { Inline } from './home';

export const profile = [
  { k: 'CURRENTLY', v: 'Looking for my next product design role', tone: 'green' },
  { k: 'BASED', v: 'Seattle, WA', tone: 'blue' },
  { k: 'FOCUS', v: 'Complex systems & enterprise tools', tone: 'gold' },
  { k: 'WORKS IN', v: 'Figma, prototyping, front-end', tone: 'red' },
] as const;

export const interests = [
  { label: 'Trail running', tone: 'green', icon: 'person-simple-run' },
  { label: 'Mandarin', tone: 'blue', icon: 'translate' },
  { label: 'Cat dad', tone: 'gold', icon: 'cat' },
  { label: 'Book club', tone: 'red', icon: 'book-open' },
] as const;

export const shelf = [
  { title: 'User Friendly', author: 'Cliff Kuang', note: 'A Fresh Perspectives selection', tone: 'red', h: 92 },
  { title: 'The Starless Sea', author: 'Erin Morgenstern', note: 'A favorite. A story within a story within a story.', tone: 'green', h: 84 },
  { title: 'Monkey King: Journey to the West', author: "Wu Cheng'en", note: 'A classic Chinese adventure', tone: 'gold', h: 96 },
  { title: 'Designing with the Mind in Mind', author: 'Jeff Johnson', note: 'Cognitive psychology for interface design', tone: 'blue', h: 88 },
] as const;

export const defaultBook = 0;

export const albums = [
  { title: 'Lady', artist: 'Six Foot Blonde', kind: 'Song', side: 'SIX FOOT BLONDE · SONG', color: '#F5C84B', tone: 'gold', audioSrc: '/audio/lady-six-foot-blonde.mp3' },
  { title: 'Pelican Town', artist: 'ConcernedApe', kind: 'Game OST', side: 'CONCERNEDAPE · GAME OST', color: '#5FA8E8', tone: 'blue', audioSrc: '/audio/pelican-town.mp3' },
  { title: 'Come and Get Your Love', artist: 'Redbone', kind: 'Song', side: 'REDBONE · SONG', color: '#42B46E', tone: 'green', audioSrc: '/audio/come-and-get-your-love.mp3' },
] as const;

/** A paragraph, or a list whose items open with a bold lead-in. */
export type AboutBlock =
  | { kind: 'p'; text: Inline[] }
  | { kind: 'list'; items: { lead: string; text: Inline[] }[] };

const links = {
  claimrunner: { text: 'ClaimRunner', href: 'https://www.claimrunner.ai/', external: true },
  easyChinese: { text: 'Easy Chinese', href: 'https://easychineselearning-rosy.vercel.app/welcome', external: true },
  myintake: { text: 'MyIntake', href: '/work/myintake/' },
} as const;

export const aboutPage = {
  title: 'About · Sam Lucia',
  description:
    'Sam Lucia is a product designer in Seattle. Information architecture, enterprise products and business analysis, now studying AI and UX at the University of Washington.',
  eyebrow: 'About',
  headline: "Complexity shouldn't be a barrier to getting things done.",
  intro:
    "I've always been interested in how people learn, navigate unfamiliar systems, and figure out what to do next. Long before I knew what UX was, video games introduced me to the ways navigation, feedback, and storytelling could guide someone through a complicated system.",

  glance: {
    heading: 'At a glance',
    items: [
      { label: 'Currently', value: 'MSIM at UW' },
      { label: 'Based', value: 'Seattle, WA' },
      { label: 'Background', value: 'Product design and business analysis' },
      { label: 'Specialization', value: 'Complex systems, information architecture, procedural UX' },
      { label: 'Exploring', value: 'Human-AI interaction, cognitive science, applied AI' },
      { label: 'Open to', value: 'Product, design, and consulting opportunities' },
    ],
  },

  sections: [
    {
      id: 'work-so-far',
      heading: 'The work so far',
      blocks: [
        {
          kind: 'p',
          text: [
            'My career has taken me across information architecture, enterprise product design, and business analysis. Each one added a layer to what I understand about how products get built. At ',
            { text: 'T-Mobile', nowrap: true },
            ', designing employee-facing products required understanding the technical requirements, business rules, and organizational structures behind them. Working as an analyst gave me another perspective on how these systems operate and how products are defined and delivered. Analysis wasn\'t a departure from design. It gave me experience with another layer of the systems I design for.',
          ],
        },
        {
          kind: 'p',
          text: [
            "More recently, I've been applying that experience to building new products in areas like healthcare, legal technology, and education. I'm particularly interested in systems where gaps in knowledge or technical capability can affect someone's access to essential services or their ability to participate in society. Small claims court assumes you already know the process. Medical intake assumes you can remember your own history. Both fail hardest for the people with the least support around them.",
          ],
        },
      ],
    },
    {
      id: 'ai-and-study',
      heading: "AI and what I'm studying",
      blocks: [
        {
          kind: 'p',
          text: [
            "I'm currently pursuing my Master's in Information Management at the University of Washington, focusing on AI, UX, and product strategy. I work with AI in three ways:",
          ],
        },
        {
          kind: 'list',
          items: [
            {
              lead: 'In the product.',
              text: [
                links.claimrunner,
                ' uses an LLM to guide people through filing a small claims case. In ',
                links.easyChinese,
                ', an AI tutor works alongside visual flashcards.',
              ],
            },
            { lead: 'In how I build.', text: ['I shipped ', links.myintake, ' solo, working with AI coding agents inside constraints I set up front.'] },
            {
              lead: 'In organizations.',
              text: ["Figuring out where AI is worth using, and how to use it responsibly. I'm still building this one."],
            },
          ],
        },
        {
          kind: 'p',
          text: [
            'My interests have increasingly shifted toward human-AI teaming, cognitive science, and how technology changes both what we\'re capable of doing and what we need to understand. Completing a task is not the same as understanding it or being able to do it on your own. If an AI fills out the form, the person gets the outcome. Whether they could do it again, or catch a mistake, depends on how the tool was designed.',
          ],
        },
      ],
    },
  ] as { id: string; heading: string; blocks: AboutBlock[] }[],

  offClock: {
    id: 'off-the-clock',
    heading: 'Off the clock',
    body: "Outside of work, you'll find me studying Mandarin, running around Washington, reading, or building things for my two cats.",
    record: { label: 'Now spinning', hint: 'Click or tap the record to change it', play: 'Play', pause: 'Pause', next: 'Next record' },
    shelf: { label: 'On the shelf', hint: 'Click or tap a spine' },
  },
};
