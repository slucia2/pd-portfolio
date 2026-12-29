/**
 * About page content. Sam's words; edit copy here, not in components.
 * `aboutPage` is the new About page (approved copy, Dec 9). `shelf` and `albums` feed its
 * 3D shelf. `profile` and `interests` are only used by the old
 * AboutSection (archive/home-v1).
 */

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

export const aboutPage = {
  title: 'About · Sam Lucia',
  description:
    'Sam Lucia is a product designer in Seattle. Information architecture, enterprise products and business analysis, now studying AI and UX at the University of Washington.',
  eyebrow: 'About',
  headline: "Complexity shouldn't be a barrier to getting things done.",
  /** Opening sentence, set heavier like the home intro, then the rest of the bio. Cut from the Dec 9 copy to the live site's length (Sam OK'd the cuts Dec 11). */
  lead: "I've always been interested in how people learn, navigate unfamiliar systems, and figure out what to do next.",
  bio: [
    "Long before I knew what UX was, video games introduced me to the ways navigation, feedback, and storytelling could guide someone through a complicated system.",
    "My career has taken me across information architecture, enterprise product design, and business analysis. At T-Mobile, designing employee-facing products required understanding the technical requirements, business rules, and organizational structures behind them. More recently, I've been building new products in healthcare, legal technology, and education.",
    "I'm pursuing my Master's in Information Management at the University of Washington, focusing on AI, UX, and product strategy.",
    "Outside of work, you'll find me studying Mandarin, running around Washington, reading, or building things for my two cats.",
  ],

  offClock: {
    label: 'Bookshelf and record player',
    /** Shown on hover or tap. Left blank, no name shows. */
    cats: { orange: 'Lilly', black: 'Elli' },
    plant: 'Shake the succulent',
    record: { label: 'Now spinning', play: 'Play', pause: 'Pause' },
    shelf: { label: 'On the shelf' },
  },
};
