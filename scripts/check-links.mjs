// Link check over the built site, served by `astro preview` (run `pnpm build` first).
// Internal links must all resolve. External links are checked too, unless
// LINKS_OFFLINE=1 (e.g. a sandbox without internet). The production domain is
// skipped until the site is deployed (canonical/OG URLs point there).
import { spawn } from 'node:child_process';
import { LinkChecker } from 'linkinator';

const PORT = 4322;
const base = `http://localhost:${PORT}/`;
const offline = process.env.LINKS_OFFLINE === '1';
const prodHost = new URL(process.env.SITE_URL ?? 'https://personal-platform.pages.dev').host.replaceAll('.', '\\.');

const server = spawn('pnpm', ['astro', 'preview', '--port', String(PORT), '--ignore-lock'], { stdio: 'ignore', detached: true });
const stop = () => { try { process.kill(-server.pid); } catch { /* already gone */ } };

let up = false;
for (let i = 0; i < 60 && !up; i++) {
  await new Promise((r) => setTimeout(r, 500));
  up = await fetch(base).then((r) => r.ok, () => false);
}
if (!up) { stop(); console.error('Preview server did not start. Did you run `pnpm build`?'); process.exit(1); }

const broken = [];
// 429 Too Many Requests means "slow down", not a dead link (LinkedIn throttles CI
// runners), so it is reported as a warning. Every other failure still fails the check.
const rateLimited = [];
const checker = new LinkChecker();
checker.on('link', (r) => {
  if (r.state !== 'BROKEN') return;
  const line = `${r.status ?? 'ERR'} ${r.url} (on ${r.parent})`;
  (r.status === 429 ? rateLimited : broken).push(line);
});
const result = await checker.check({
  path: base,
  recurse: true,
  timeout: 15000,
  retry: true,
  linksToSkip: [`^https?://${prodHost}`, ...(offline ? ['^https?://(?!localhost)'] : [])],
});
stop();
console.log(`Scanned ${result.links.length} links${offline ? ' (external skipped)' : ''}.`);
if (rateLimited.length) console.warn(`Warning: rate-limited (429), not checked:\n${rateLimited.join('\n')}`);
if (broken.length) { console.error(`Broken links:\n${broken.join('\n')}`); process.exit(1); }
console.log('No broken links.');
