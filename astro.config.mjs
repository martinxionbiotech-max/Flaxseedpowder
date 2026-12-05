import { defineConfig } from 'astro/config';

// Production host: chinaflaxseed.com. Canonical URLs and hreflang are emitted
// from SITE.url; PUBLIC_SITE_URL can override the host for staging.
export default defineConfig({
  output: 'static',
  build: { format: 'directory' },
});
