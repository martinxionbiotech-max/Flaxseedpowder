import { defineConfig } from 'astro/config';

// The production host is deliberately unset until the owner confirms the
// domain. Canonical URLs and hreflang are emitted only when PUBLIC_SITE_URL is
// provided at build time.
export default defineConfig({
  output: 'static',
  build: { format: 'directory' },
});
