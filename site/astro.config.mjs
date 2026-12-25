import { defineConfig } from 'astro/config';
import { rm } from 'node:fs/promises';

// Dev-only pages: built so the dev server can serve them, then removed from production output.
const devOnlyPages = ['styleguide'];

export default defineConfig({
  // Live address. Link preview tags need full URLs.
  site: 'https://samlucia.com',
  devToolbar: { enabled: false },
  integrations: [
    {
      name: 'drop-dev-only-pages',
      hooks: {
        'astro:build:done': async ({ dir }) => {
          for (const page of devOnlyPages) {
            await rm(new URL(`${page}/`, dir), { recursive: true, force: true });
          }
        },
      },
    },
  ],
});
