import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'missing-middle-financing',
    compatibilityDate: '2026-12-01',
    workersDev: true,
    assets: { notFoundHandling: '404-page' }
  }
});
