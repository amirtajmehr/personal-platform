// Build-time only: text-based PDF and DOCX from the résumé model.
// Both use real text (no images), so ATS parsers extract it cleanly.
import PDFDocument from 'pdfkit';
import { Document, Packer, Paragraph, HeadingLevel, TextRun } from 'docx';
import type { ResumeModel } from './resume';

export async function resumeToPdf(r: ResumeModel): Promise<Uint8Array> {
  const doc = new PDFDocument({
    size: 'LETTER',
    margin: 54,
    info: { Title: `${r.name} · Résumé`, Author: r.name },
    // Fixed dates keep the output reproducible between builds.
    pdfVersion: '1.7',
  });
  doc.info.CreationDate = new Date('2026-01-01T00:00:00Z');
  const chunks: Buffer[] = [];
  doc.on('data', (c: Buffer) => chunks.push(c));
  const done = new Promise<void>((resolve) => doc.on('end', () => resolve()));

  const h = (t: string) => doc.moveDown(0.8).font('Helvetica-Bold').fontSize(12).text(t.toUpperCase()).moveDown(0.2);
  const p = (t: string) => doc.font('Helvetica').fontSize(10).text(t, { lineGap: 2 });

  doc.font('Helvetica-Bold').fontSize(20).text(r.name);
  doc.font('Helvetica').fontSize(11).text(r.headline);
  p(r.contacts.map((c) => `${c.label}: ${c.value}`).join('  |  '));
  h('Summary');
  p(r.summary);
  h('Education');
  r.education.forEach(p);
  h('Skills');
  r.skills.forEach((s) => p(`${s.area}: ${s.items.join(', ')}`));
  h('Experience');
  r.experience.forEach((e) => {
    doc.font('Helvetica-Bold').fontSize(10).text(`${e.title} (${e.dates})`);
    e.bullets.forEach((b) => p(`- ${b}`));
  });
  h('Target roles');
  p(r.targetRoles);
  h('Certifications');
  r.certifications.forEach(p);
  h('Current learning');
  p(r.learning.join(' · '));
  h('Selected projects');
  r.projects.forEach((x) => p(`- ${x}`));
  doc.end();
  await done;
  return new Uint8Array(Buffer.concat(chunks));
}

export async function resumeToDocx(r: ResumeModel): Promise<Uint8Array> {
  const para = (text: string) => new Paragraph({ children: [new TextRun(text)] });
  const head = (text: string) => new Paragraph({ text, heading: HeadingLevel.HEADING_2 });
  const bullet = (text: string) => new Paragraph({ text, bullet: { level: 0 } });
  const doc = new Document({
    creator: r.name,
    title: `${r.name} · Résumé`,
    sections: [
      {
        children: [
          new Paragraph({ text: r.name, heading: HeadingLevel.TITLE }),
          para(r.headline),
          para(r.contacts.map((c) => `${c.label}: ${c.value}`).join(' | ')),
          head('Summary'),
          para(r.summary),
          head('Education'),
          ...r.education.map(para),
          head('Skills'),
          ...r.skills.map((s) => para(`${s.area}: ${s.items.join(', ')}`)),
          head('Experience'),
          ...r.experience.flatMap((e) => [
            new Paragraph({ children: [new TextRun({ text: `${e.title} (${e.dates})`, bold: true })] }),
            ...e.bullets.map(bullet),
          ]),
          head('Target roles'),
          para(r.targetRoles),
          head('Certifications'),
          ...r.certifications.map(para),
          head('Current learning'),
          para(r.learning.join(' · ')),
          head('Selected projects'),
          ...r.projects.map(bullet),
        ],
      },
    ],
  });
  return new Uint8Array(await Packer.toBuffer(doc));
}
