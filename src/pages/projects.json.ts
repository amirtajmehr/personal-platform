import type { APIRoute } from 'astro';
import { getProjects } from '@/lib/content';
import { visibleStatus } from '@/site.config';

export const GET: APIRoute = async ({ site }) => {
  const projects = (await getProjects()).map(({ id, data }) => ({
    id,
    title: data.title,
    summary: data.summary,
    categories: data.categories,
    status: visibleStatus(data.status),
    stack: data.stack,
    proves: data.proves,
    placeholder: data.placeholder,
    url: data.hasCaseStudy ? new URL(`/projects/${id}/`, site).toString() : null,
    repo: data.repo ?? null,
    updated: data.updated.toISOString().slice(0, 10),
  }));
  return new Response(JSON.stringify({ projects }, null, 2), { headers: { 'Content-Type': 'application/json' } });
};
