import { describe, it, expect } from 'vitest';
import { buildResume, resumeToText } from '@/lib/resume';
import { resumeToPdf, resumeToDocx } from '@/lib/resume-files';

const model = buildResume({
  capabilities: [{ name: 'Security', skills: ['Hardening'] }],
  experience: [{ role: 'Role title', organisation: 'Org', dates: 'Dates', achievements: ['x'], placeholder: true }],
  certifications: [],
  projects: [{ title: 'This platform', summary: 'Static site', placeholder: false }],
  siteUrl: 'https://example.com/',
});

describe('résumé', () => {
  it('text output is in ATS reading order', () => {
    const txt = resumeToText(model);
    const order = ['Amir Tajmehr', 'SUMMARY', 'EDUCATION', 'SKILLS', 'EXPERIENCE', 'TARGET ROLES', 'CERTIFICATIONS', 'CURRENT LEARNING', 'SELECTED PROJECTS'];
    const idx = order.map((s) => txt.indexOf(s));
    expect(idx.every((i) => i >= 0)).toBe(true);
    expect([...idx].sort((a, b) => a - b)).toEqual(idx);
  });
  it('marks placeholders instead of inventing facts', () => {
    expect(resumeToText(model)).toContain('Role title, Org [to confirm]');
    expect(resumeToText(model)).toContain('Email: [to add]');
  });
  it('produces a text-based PDF and a DOCX', async () => {
    const pdf = Buffer.from(await resumeToPdf(model));
    expect(pdf.subarray(0, 5).toString()).toBe('%PDF-');
    expect(pdf.toString('latin1')).toContain('/Font');
    const docx = Buffer.from(await resumeToDocx(model));
    expect(docx.subarray(0, 2).toString()).toBe('PK');
  });
});
