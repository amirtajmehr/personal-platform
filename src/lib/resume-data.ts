import { getCapabilities, getExperience, getProjects } from './content';
import { getCollection } from 'astro:content';
import { buildResume } from './resume';
import { FEATURES } from '@/site.config';

export async function loadResume(site: URL | undefined) {
  const [caps, exp, certs, projects] = await Promise.all([
    getCapabilities(),
    getExperience(),
    getCollection('certifications'),
    getProjects(),
  ]);
  return buildResume({
    capabilities: caps.map((c) => c.data),
    experience: exp.map((e) => e.data),
    certifications: certs.map((c) => ({ ...c.data, placeholder: false })),
    projects: projects.filter((p) => !p.data.placeholder && p.data.status !== 'Status to confirm').map((p) => p.data),
    siteUrl: site?.toString() ?? '',
    hideUnconfirmed: !FEATURES.placeholders,
  });
}
