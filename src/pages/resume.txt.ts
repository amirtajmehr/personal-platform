import type { APIRoute } from 'astro';
import { loadResume } from '@/lib/resume-data';
import { resumeToText } from '@/lib/resume';

export const GET: APIRoute = async ({ site }) =>
  new Response(resumeToText(await loadResume(site)), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
