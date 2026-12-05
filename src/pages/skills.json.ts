import type { APIRoute } from 'astro';
import { getCapabilities } from '@/lib/content';

export const GET: APIRoute = async ({ site }) => {
  const areas = (await getCapabilities()).map(({ id, data }) => ({
    id,
    name: data.name,
    skills: data.skills,
    skillsConfirmed: data.skillsConfirmed,
    evidence: data.evidence.map((e) => ({ ...e, href: new URL(e.href, site).toString() })),
  }));
  return new Response(JSON.stringify({ areas }, null, 2), { headers: { 'Content-Type': 'application/json' } });
};
