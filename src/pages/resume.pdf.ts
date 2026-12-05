import type { APIRoute } from 'astro';
import { loadResume } from '@/lib/resume-data';
import { resumeToPdf } from '@/lib/resume-files';

export const GET: APIRoute = async ({ site }) =>
  new Response(Buffer.from(await resumeToPdf(await loadResume(site))), { headers: { 'Content-Type': 'application/pdf' } });
