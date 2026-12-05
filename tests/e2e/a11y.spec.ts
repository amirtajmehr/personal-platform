import { test, expect } from '@playwright/test';
import { AxeBuilder } from '@axe-core/playwright';
import { PAGES } from './pages';

for (const colorScheme of ['light', 'dark'] as const) {
  for (const path of PAGES) {
    test(`axe ${colorScheme} ${path}`, async ({ page }) => {
      await page.emulateMedia({ colorScheme });
      await page.goto(path);
      const { violations } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      const summary = violations.map((v) => `${v.impact} ${v.id}: ${v.nodes.map((n) => n.target.join(' ')).slice(0, 3).join(' | ')}`);
      expect(summary).toEqual([]);
    });
  }
}
