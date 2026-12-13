
import { defineConfig, devices } from '@playwright/test';
import 'dotenv/config';

export default defineConfig({
  testDir: './tests',

  fullyParallel: false,
  forbidOnly: Boolean(process.env.CI),
  retries: 0,

  // Relatórios solicitados para a entrega
  reporter: [
    ['list'],
    [
      'html',
      {
        outputFolder: 'playwright-report',
        open: 'never',
      },
    ],
    [
      'json',
      {
        outputFile: 'test-results/results.json',
      },
    ],
  ],

  // Diretório dos resultados e evidências
  outputDir: 'test-results',

  use: {
    baseURL: process.env.API_BASE_URL,

    // Evidências de execução
    screenshot: 'on',
    video: 'on',
    trace: 'on',

    ...devices['Desktop Chrome'],
  },

  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
      },
    },
  ],
});
