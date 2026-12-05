import type { APIRoute } from 'astro';
import { SITE, visibleStatus } from '@/site.config';
import { getCapabilities, getProjects } from '@/lib/content';

// Optional, low priority (see docs/PRD.md). Generated from the same source as the pages.
export const GET: APIRoute = async ({ site }) => {
  const u = (p: string) => new URL(p, site).toString();
  const caps = await getCapabilities();
  const projects = (await getProjects()).filter((p) => !p.data.placeholder);
  const body = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.degree}, ${SITE.university}. ${SITE.areas.join(', ')}.`,
    '',
    SITE.summary,
    '',
    '## Capabilities (with evidence)',
    ...caps.map((c) => `- ${c.data.name}: ${c.data.skills.join(', ')}. Evidence: ${c.data.evidence.map((e) => `${e.type}: ${e.label}`).join('; ')}`),
    '',
    '## Projects',
    ...projects.map((p) => `- [${p.data.title}](${u(p.data.hasCaseStudy ? `/projects/${p.id}/` : `/projects/#${p.id}`)})${visibleStatus(p.data.status) ? ` (${p.data.status})` : ''}: ${p.data.summary}`),
    '',
    '## Key pages',
    `- [Résumé](${u('/resume/')}) · [TXT](${u('/resume.txt')}) · [PDF](${u('/resume.pdf')})`,
    `- [Professional profile](${u('/professional/')})`,
    `- [Projects JSON](${u('/projects.json')}) · [Skills JSON](${u('/skills.json')})`,
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
