// Single source for identity. The homepage, résumé (HTML, TXT, PDF, DOCX),
// JSON-LD, llms.txt and skills.json all read from here.
//
// Anything with `confirmed: false` renders a visible "To confirm" badge.
// Never add employers, dates or credentials that Amir has not provided.

export interface SocialLink {
  label: string;
  /** null = not provided yet; rendered as a placeholder, not a link. */
  href: string | null;
}

export const SITE = {
  name: 'Amir Tajmehr',
  degree: 'MSc Computer Science',
  university: 'University of New Brunswick',
  universityShort: 'UNB',
  headline: {
    text: 'Computer Science Professional · Software, Infrastructure & Applied AI',
    confirmed: false, // Open decision: Amir to approve or replace.
  },
  areas: ['Networking & infrastructure', 'Security', 'AI engineering', 'Full-stack & data'],
  summary:
    'Computer scientist with hands-on background in software development and databases, IT support, networking and infrastructure, now growing into AI engineering. This site links each skill to work you can inspect.',
  location: { text: 'Canada', confirmed: false },
  description:
    'Amir Tajmehr: MSc Computer Science (UNB). Networking, security, AI engineering and full-stack work, each linked to evidence.',
  targetRoles: {
    items: ['Software developer', 'AI / ML engineer', 'Network or infrastructure engineer', 'IT systems'],
    confirmed: false,
  },
  preferences: {
    items: [
      { label: 'Location', value: 'Canada · remote or hybrid' },
      { label: 'Availability', value: 'Open to full-time roles' },
    ],
    confirmed: false,
  },
  now: {
    text: 'Building this platform in public with an AI-assisted workflow, and writing up network and security labs.',
    confirmed: false,
  },
  social: {
    github: { label: 'GitHub', href: 'https://github.com/amirtajmehr' } as SocialLink,
    linkedin: { label: 'LinkedIn', href: null } as SocialLink,
    email: { label: 'Email', href: null } as SocialLink,
  },
  locale: 'en',
} as const;

export const NAV_LINKS = [
  { label: 'Professional', href: '/professional' },
  { label: 'Projects', href: '/projects' },
  { label: 'Knowledge', href: '/knowledge' },
  { label: 'About', href: '/about' },
] as const;

export const MUSIC_NAV_LINKS = [
  { label: 'Songs', href: '/music#songs' },
  { label: 'Recordings', href: '/music#recordings' },
] as const;

export const PROJECT_CATEGORIES = [
  'AI engineering',
  'Full-stack',
  'Networking',
  'Security',
  'Data',
  'Open source',
  'Music tech',
] as const;
export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export const socialLinks = (): SocialLink[] => Object.values(SITE.social);
