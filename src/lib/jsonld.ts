import { SITE } from '@/site.config';

export function personJsonLd(site: URL | undefined) {
  const base = site?.toString() ?? '/';
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: SITE.name,
    url: base,
    description: SITE.summary,
    jobTitle: SITE.headline.text,
    alumniOf: SITE.education.map((e) => ({ '@type': 'CollegeOrUniversity', name: e.school })),
    hasCredential: {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'degree',
      name: SITE.degree,
      recognizedBy: { '@type': 'CollegeOrUniversity', name: SITE.university },
    },
    knowsAbout: [...SITE.areas],
    sameAs: Object.values(SITE.social)
      .map((s) => s.href)
      .filter((h): h is string => !!h && h.startsWith('http')),
  };
}

export function creativeWorkJsonLd(opts: {
  type?: 'CreativeWork' | 'Article' | 'MusicComposition' | 'SoftwareSourceCode';
  name: string;
  description: string;
  url: URL;
  dateModified?: Date;
  inLanguage?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': opts.type ?? 'CreativeWork',
    name: opts.name,
    description: opts.description,
    url: opts.url.toString(),
    inLanguage: opts.inLanguage ?? 'en',
    ...(opts.dateModified ? { dateModified: opts.dateModified.toISOString().slice(0, 10) } : {}),
    author: { '@type': 'Person', name: SITE.name },
  };
}
