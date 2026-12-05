/// <reference types="vitest/config" />
import { getViteConfig } from 'astro/config';

// getViteConfig gives unit tests the same aliases (@/…) as the site.
export default getViteConfig({
  test: { include: ['tests/unit/**/*.test.ts'] },
});
