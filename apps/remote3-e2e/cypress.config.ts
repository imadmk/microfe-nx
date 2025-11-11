import { nxE2EPreset } from '@nx/cypress/plugins/cypress-preset';
import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    ...nxE2EPreset(__filename, {
      "cypressDir": "src",
      "webServerCommands": {
        "default": "pnpm exec nx run remote3:serve",
        "production": "pnpm exec nx run remote3:preview"
      },
      "ciWebServerCommand": "pnpm exec nx run remote3:preview",
      "ciBaseUrl": "http://localhost:4203"
    }),
    baseUrl: 'http://localhost:4203'
  }
});
