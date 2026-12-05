import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { SITE } from '@/site.config';
import { getKnowledge, getProjects } from '@/lib/content';

export const GET: APIRoute = async ({ site }) => {
  const knowledge = (await getKnowledge()).map((k) => ({
    title: k.data.title,
    description: k.data.summary,
    pubDate: k.data.published,
    link: `/knowledge/${k.id}/`,
  }));
  const projects = (await getProjects())
    .filter((p) => p.data.hasCaseStudy && !p.data.placeholder)
    .map((p) => ({ title: `Project: ${p.data.title}`, description: p.data.summary, pubDate: p.data.updated, link: `/projects/${p.id}/` }));
  return rss({
    title: `${SITE.name} · updates`,
    description: 'New articles, labs and projects.',
    site: site ?? 'https://example.com',
    items: [...knowledge, ...projects].sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf()),
  });
};
