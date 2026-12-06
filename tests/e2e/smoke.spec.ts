import { test, expect } from '@playwright/test';
import { PAGES } from './pages';
import { FEATURES, SITE } from '../../src/site.config';

for (const path of PAGES) {
  test(`smoke ${path}`, async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    page.on('pageerror', (e) => errors.push(e.message));
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    // Contact links visible on every page (footer). Links without a confirmed URL
    // (GitHub, email) show as "(to add)" only while FEATURES.placeholders is on.
    await expect(page.locator('footer [data-contact-links]')).toContainText('LinkedIn');
    if (FEATURES.placeholders) {
      await expect(page.locator('footer [data-contact-links]')).toContainText('GitHub');
    } else {
      // Launch mode: no unconfirmed content anywhere on the page.
      await expect(page.locator('footer [data-contact-links]')).not.toContainText('(to add)');
      await expect(page.locator('[data-placeholder]')).toHaveCount(0);
      await expect(page.locator('body')).not.toContainText('Status to confirm');
    }
    // JSON-LD Person on every page.
    const ld = await page.locator('script[type="application/ld+json"]').first().textContent();
    expect(JSON.parse(ld ?? '{}')['@type']).toBe('Person');
    // No CSP violations or script errors.
    expect(errors).toEqual([]);
  });
}

test('360px wide: no horizontal scroll on any page', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  for (const path of PAGES) {
    await page.goto(path);
    const sw = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(sw, path).toBeLessThanOrEqual(360);
  }
});

test('career site does not link to the parked Music area', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-area', 'pro');
  await expect(page.locator('a[href^="/music"]')).toHaveCount(0);
  await page.goto('/music/');
  await expect(page.locator('html')).toHaveAttribute('data-area', 'music');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: /Professional site/ }).click();
  await expect(page.locator('html')).toHaveAttribute('data-area', 'pro');
});

test('homepage: one identity, glance card, three skill paths, selected work', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h1')).toHaveText(SITE.name);
  await expect(page.locator('[data-intro]')).toHaveText(SITE.summary);
  const glance = page.locator('[data-glance]');
  for (const t of ['Seeking', 'Education', 'Background', 'Certified', 'CCNA']) await expect(glance).toContainText(t);
  await expect(page.locator('[data-skill-path]')).toHaveCount(3);
  await expect(page.locator('[data-selected-work] li')).toHaveCount(3);
  // Approved design: no company names on the homepage, and no proof lines or capability grid.
  await expect(page.locator('main')).not.toContainText('ParsOnline');
  await expect(page.locator('[data-capability]')).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'Download résumé' })).toHaveAttribute('href', '/resume.pdf');
});

test('Start here replaces About: four parts, no tool roles, old link redirects', async ({ page }) => {
  await page.goto('/start-here/');
  await expect(page.locator('main h2')).toHaveCount(4);
  await expect(page.locator('[data-bio]')).toHaveText(SITE.bio);
  await expect(page.locator('[data-story] > li').first()).toBeVisible();
  for (const t of ['Codex', 'Cursor', 'Who does what']) await expect(page.locator('main')).not.toContainText(t);
  await expect(page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Start here' })).toBeVisible();
  await page.goto('/about/');
  await page.waitForURL(/\/start-here\/?$/);
});

test('light by default, even when the system prefers dark', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  await expect(page.locator('html')).not.toHaveClass(/dark/);
});

test('theme toggle switches and persists', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  await expect(page.locator('html')).not.toHaveClass(/dark/);
  await page.getByRole('button', { name: /light and dark/ }).click();
  await expect(page.locator('html')).toHaveClass(/dark/);
  await page.goto('/projects/');
  await expect(page.locator('html')).toHaveClass(/dark/);
});

test('project filter narrows the list', async ({ page }) => {
  await page.goto('/projects/');
  const all = await page.locator('[data-project]:visible').count();
  await page.getByRole('button', { name: 'Networking' }).click();
  await expect(page.getByRole('button', { name: 'Networking' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('button', { name: 'Music tech' })).toHaveCount(0);
  const music = await page.locator('[data-project]:visible').count();
  expect(music).toBeGreaterThan(0);
  expect(music).toBeLessThan(all);
});

test('song page: Persian RTL with LTR chords, transpose by keyboard', async ({ page }) => {
  await page.goto('/music/bia-ta-gol-barafshanim/');
  const song = page.locator('[data-song]');
  await expect(song).toHaveAttribute('lang', 'fa');
  await expect(song).toHaveCSS('direction', 'rtl');
  await expect(page.locator('[data-chord]').first()).toHaveAttribute('dir', 'ltr');
  await expect(page.locator('[data-meta="key"]')).toHaveText('Em');
  await expect(page.locator('[data-meta="rights"]')).toHaveText('Public domain');

  const up = page.getByRole('button', { name: 'Transpose up a semitone' });
  await up.focus();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Enter');
  await expect(page.locator('[data-meta="key"]')).toHaveText('F#m');
  await expect(page.locator('[data-chord]').first()).toHaveText('F#m');
  await page.getByRole('button', { name: 'Reset' }).click();
  await expect(page.locator('[data-chord]').first()).toHaveText('Em');
});

test('chords sit above the right edge of their lyric', async ({ page }) => {
  await page.goto('/music/bia-ta-gol-barafshanim/');
  const offsets = await page.$$eval('[data-pair]', (pairs) =>
    pairs.flatMap((p) => {
      const chord = p.querySelector('[data-chord]')!;
      const lyric = p.querySelector('[data-lyric]')!;
      if (!chord.textContent) return [];
      const box = (el: Element) => {
        const r = document.createRange();
        r.selectNodeContents(el);
        return r.getBoundingClientRect();
      };
      const c = box(chord), l = box(lyric);
      return [{ dx: Math.abs(c.right - l.right), above: c.bottom <= l.top + 2 }];
    }),
  );
  expect(offsets.length).toBeGreaterThan(0);
  for (const o of offsets) {
    expect(o.dx).toBeLessThanOrEqual(3);
    expect(o.above).toBe(true);
  }
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('song lyrics and chords still render; tools stay hidden', async ({ page }) => {
    await page.goto('/music/bia-ta-gol-barafshanim/');
    await expect(page.locator('[data-line]')).toHaveCount(4);
    await expect(page.locator('[data-song-tools]')).toBeHidden();
  });
});

test('machine-readable files are generated and consistent', async ({ request }) => {
  const txt = await (await request.get('/resume.txt')).text();
  for (const s of ['Amir Tajmehr', 'EDUCATION', 'MSc Computer Science, University of New Brunswick', 'Network Engineer', 'SKILLS', 'EXPERIENCE', 'CURRENT LEARNING']) expect(txt).toContain(s);
  expect(txt).not.toContain('[to confirm]');
  const sitemap = await (await request.get('/sitemap-0.xml')).text();
  expect(sitemap).not.toContain('/music');
  const skills = await (await request.get('/skills.json')).json();
  expect(skills.areas).toHaveLength(4);
  const projects = await (await request.get('/projects.json')).json();
  expect(projects.projects.length).toBeGreaterThan(3);
  const pdf = await request.get('/resume.pdf');
  expect((await pdf.body()).subarray(0, 5).toString()).toBe('%PDF-');
  const docx = await request.get('/resume.docx');
  expect((await docx.body()).subarray(0, 2).toString()).toBe('PK');
  expect((await request.get('/llms.txt')).ok()).toBe(true);
  expect((await request.get('/rss.xml')).ok()).toBe(true);
  expect((await request.get('/sitemap-index.xml')).ok()).toBe(true);
});
