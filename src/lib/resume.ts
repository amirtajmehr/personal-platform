// One résumé model, many renderers. Every format (HTML, TXT, PDF, DOCX) reads
// this so they stay identical. Placeholder items are marked "[to confirm]".
import { SITE } from '@/site.config';

export interface ResumeModel {
  name: string;
  headline: string;
  location: string;
  contacts: { label: string; value: string }[];
  summary: string;
  education: string[];
  skills: { area: string; items: string[] }[];
  experience: { title: string; dates: string; bullets: string[]; placeholder: boolean }[];
  targetRoles: string;
  certifications: string[];
  projects: string[];
}

const mark = (text: string, placeholder: boolean) => (placeholder ? `${text} [to confirm]` : text);

export interface ResumeInput {
  capabilities: { name: string; skills: string[] }[];
  experience: { role: string; organisation: string; dates: string; achievements: string[]; placeholder: boolean }[];
  certifications: { name: string; issuer: string; year: string; verifyUrl: string | null; placeholder: boolean }[];
  projects: { title: string; summary: string; placeholder: boolean }[];
  siteUrl: string;
}

export function buildResume(input: ResumeInput): ResumeModel {
  const contacts = Object.values(SITE.social).map((s) => ({ label: s.label, value: s.href ?? '[to add]' }));
  contacts.push({ label: 'Website', value: input.siteUrl });
  return {
    name: SITE.name,
    headline: mark(SITE.headline.text, !SITE.headline.confirmed),
    location: mark(SITE.location.text, !SITE.location.confirmed),
    contacts,
    summary: SITE.summary,
    education: [`${SITE.degree}, ${SITE.university}`],
    skills: input.capabilities.map((c) => ({ area: c.name, items: c.skills })),
    experience: input.experience.map((e) => ({
      title: mark(`${e.role}, ${e.organisation}`, e.placeholder),
      dates: e.dates,
      bullets: e.achievements,
      placeholder: e.placeholder,
    })),
    targetRoles: mark(SITE.targetRoles.items.join(' · '), !SITE.targetRoles.confirmed),
    certifications: input.certifications.map((c) =>
      mark(`${c.name}, ${c.issuer}, ${c.year}${c.verifyUrl ? ` (verify: ${c.verifyUrl})` : ''}`, c.placeholder),
    ),
    projects: input.projects.map((p) => mark(`${p.title}: ${p.summary}`, p.placeholder)),
  };
}

/** Plain text in reading order, for ATS parsers. */
export function resumeToText(r: ResumeModel): string {
  const section = (title: string, lines: string[]) => [``, title.toUpperCase(), ...lines];
  return [
    r.name,
    r.headline,
    r.location,
    ...r.contacts.map((c) => `${c.label}: ${c.value}`),
    ...section('Summary', [r.summary]),
    ...section('Education', r.education),
    ...section('Skills', r.skills.map((s) => `${s.area}: ${s.items.join(', ')}`)),
    ...section(
      'Experience',
      r.experience.flatMap((e) => [`${e.title} (${e.dates})`, ...e.bullets.map((b) => `- ${b}`)]),
    ),
    ...section('Target roles', [r.targetRoles]),
    ...section('Certifications', r.certifications),
    ...section('Selected projects', r.projects.map((p) => `- ${p}`)),
    '',
  ].join('\n');
}
