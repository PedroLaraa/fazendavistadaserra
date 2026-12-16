import { defineConfig, devices } from "@playwright/test";

// Testa o build de produção (pasta out/) servido com os mesmos cabeçalhos da produção.
// Rode `npm run build` antes. Usa o Chrome instalado na máquina (channel "chrome").
export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  reporter: [["list"]],
  use: { baseURL: "http://localhost:3100", channel: "chrome" },
  webServer: {
    command: "node scripts/servidor-local.mjs",
    env: { PORT: "3100" },
    url: "http://localhost:3100",
    reuseExistingServer: false,
  },
  projects: [
    { name: "celular", use: { ...devices["Pixel 7"], channel: "chrome", viewport: { width: 360, height: 780 } } },
    { name: "tablet", use: { viewport: { width: 768, height: 1024 } } },
    { name: "computador", use: { viewport: { width: 1280, height: 800 } } },
  ],
});
