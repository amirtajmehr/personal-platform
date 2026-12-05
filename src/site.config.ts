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
  summary:
    'Computer science professional working across generative AI, full-stack development, network engineering and IT support. ISP network engineering experience, an MSc in Computer Science (University of New Brunswick) and a Master’s in Information Systems (Hacettepe University). I build AI and web applications, including this site.',
  description:
    'Amir Tajmehr: MSc Computer Science (UNB). Generative AI, full-stack development, network engineering and IT support, each linked to projects and experience.',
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
  { label: 'About', href: '/about' },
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
