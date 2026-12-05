import type { APIRoute } from 'astro';
import { loadResume } from '@/lib/resume-data';
import { resumeToDocx } from '@/lib/resume-files';

export const GET: APIRoute = async ({ site }) =>
  new Response(Buffer.from(await resumeToDocx(await loadResume(site))), {
    headers: { 'Content-Type': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' },
  });
