// Single source for identity. The homepage, résumé (HTML, TXT, PDF, DOCX),
// JSON-LD, llms.txt and skills.json all read from here.
//
// Rules: only facts Amir has confirmed. Anything unconfirmed is null or
// `confirmed: false` and renders a visible badge, or is left out.
// FEATURES.placeholders = false hides those badges and items for launch.

export interface SocialLink {
  label: string;
  /** null = not provided or not approved for public use yet. */
  href: string | null;
}

export interface Education {
  degree: string;
  school: string;
  country: string;
  dates: string;
}

export const SITE = {
  name: 'Amir Tajmehr',
  degree: 'MSc Computer Science',
  university: 'University of New Brunswick',
  universityShort: 'UNB',
  headline: {
    // Working headline approved by Amir (5 Dec 2026), not a permanent brand decision.
    text: 'Computer Science Professional · Software, Infrastructure & Applied AI',
    confirmed: true,
  },
  areas: ['Generative AI engineering', 'Full-stack development', 'Network engineering', 'IT support'],
  // Intro 1, chosen by Amir on 6 Dec 2026 for the homepage redesign (PW-R1).
  summary:
    'Computer Science professional with an MSc from the University of New Brunswick and ISP network engineering experience. I work on network infrastructure and security, and build practical software and AI tools.',
  /** Third-person bio for the "Start here" page: recruiters can copy it. Same facts as the summary. */
  bio: 'Amir Tajmehr is a Computer Science professional with an MSc from the University of New Brunswick and ISP network engineering experience, working on network infrastructure and security and building practical software and AI tools.',
  description:
    'Amir Tajmehr: Computer Science professional, MSc (UNB), with ISP network engineering experience. Network infrastructure, security, software and AI tools.',
  /** "What I'm working on now" on the Start here page. Confirmed facts only. */
  now: 'Building this website and writing up my projects. Looking for network, security, systems and AI roles.',
  /** "At a glance" card on the homepage (approved 6 Dec 2026). No company names on the homepage. */
  glance: {
    seeking: 'Network, security, systems and AI roles',
    education: 'MSc Computer Science, UNB',
    background: ['Network Engineer', 'Network Specialist', 'Software Development'],
  },
  /** Three skill paths shown on the homepage, under one identity. Skills are self-reported. */
  skillPaths: [
    { title: 'Networks & infrastructure', skills: 'Routing, switching, Cisco, ISP operations' },
    { title: 'Security & systems', skills: 'Hardening, segmentation, monitoring' },
    { title: 'AI & software', skills: 'LLM apps, Python, web, CI/CD' },
  ],
  /** null = photo-free layout. Set to an image path in /public to show a portrait. */
  photo: null as string | null,
  targetRoles: [
    'Generative AI Engineer',
    'AI Application Developer',
    'Full-Stack Developer',
    'Software Developer',
    'Network Engineer',
    'Network Administrator',
    'Network Support Technician',
    'IT Support Specialist',
    'Systems Administrator',
    'Network & infrastructure security',
  ],
  education: [
    { degree: 'MSc Computer Science', school: 'University of New Brunswick', country: 'Canada', dates: 'Sep 2022 – May 2024' },
    { degree: 'Master’s in Information Systems', school: 'Hacettepe University', country: 'Turkey', dates: 'Sep 2016 – Jul 2019' },
  ] as Education[],
  learning: [
    'AI Engineer Core Track (Ed Donner)',
    'Machine Learning A–Z',
    'Python development',
    'Fortinet FortiGate',
    'Microsoft Azure',
    'Modern full-stack development',
  ],
  social: {
    linkedin: { label: 'LinkedIn', href: 'https://www.linkedin.com/in/amir-tajmehr-50015867/' } as SocialLink,
    github: { label: 'GitHub', href: null } as SocialLink, // URL to be provided by Amir
    email: { label: 'Email', href: null } as SocialLink, // public use pending Amir's confirmation
  },
  locale: 'en',
} as const;

/**
 * Feature switches. The Music area is built but parked: not linked from the
 * career site and not indexed, until it moves to its own subdomain.
 */
export const FEATURES = {
  music: false,
  /**
   * Show "To confirm" badges and "(to add)" links for unconfirmed content.
   * false (launch mode, Amir 5 Dec 2026): unconfirmed items are hidden, so the
   * live site shows only confirmed facts. Set true to see every gap again.
   */
  placeholders: false,
} as const;

/** Project status to show, or null when it is unconfirmed and placeholders are hidden. */
export const visibleStatus = (status: string): string | null =>
  status === 'Status to confirm' && !FEATURES.placeholders ? null : status;

export const NAV_LINKS = [
  { label: 'Professional', href: '/professional' },
  { label: 'Projects', href: '/projects' },
  { label: 'Knowledge', href: '/knowledge' },
  { label: 'Start here', href: '/start-here' },
] as const;

export const MUSIC_NAV_LINKS = [
  { label: 'Songs', href: '/music#songs' },
  { label: 'Recordings', href: '/music#recordings' },
] as const;

export const PROJECT_CATEGORIES = [
  'Generative AI',
  'Full-stack',
  'Networking',
  'IT support',
  'Security',
  'Data',
  'Open source',
  'Music tech',
] as const;
export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export const socialLinks = (): SocialLink[] =>
  Object.values(SITE.social).filter((s) => s.href !== null || FEATURES.placeholders);
