import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("página inicial", () => {
  test("carrega sem erro no console e sem violação de CSP", async ({ page }) => {
    const erros: string[] = [];
    page.on("console", (m) => m.type() === "error" && erros.push(m.text()));
    page.on("pageerror", (e) => erros.push(e.message));
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    expect(erros).toEqual([]);
  });

  test("tem um único H1 e lang pt-BR (EXT-05, A11Y-04)", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  });

  test("sem rolagem horizontal (EXT-04)", async ({ page }) => {
    await page.goto("/");
    const larguras = await page.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth]);
    expect(larguras[0]).toBeLessThanOrEqual(larguras[1]);
  });

  test("sem violações de acessibilidade do axe (A11Y)", async ({ page }) => {
    await page.goto("/");
    const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    expect(r.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
  });

  test("todo botão de WhatsApp abre o wa.me com a mensagem pronta", async ({ page }) => {
    await page.goto("/");
    const links = page.locator('a[href^="https://wa.me/"]');
    expect(await links.count()).toBeGreaterThanOrEqual(3);
    for (const href of await links.evaluateAll((as) => as.map((a) => a.getAttribute("href")!))) {
      const url = new URL(href);
      expect(url.searchParams.get("text")).toContain("Fazenda Vista da Serra");
    }
    for (const rel of await links.evaluateAll((as) => as.map((a) => a.getAttribute("rel")))) {
      expect(rel).toContain("noopener");
    }
  });

  test("todos os links internos levam a algo que existe (DES-19)", async ({ page, request }) => {
    await page.goto("/");
    const hrefs = await page.locator("a[href]").evaluateAll((as) => as.map((a) => a.getAttribute("href")!));
    for (const h of hrefs.filter((h) => h.startsWith("/") || h.startsWith("#"))) {
      const [caminho, ancora] = h.split("#");
      if (ancora) expect(await page.locator(`#${ancora}`).count(), h).toBe(1);
      if (caminho && caminho !== "/") expect((await request.get(caminho)).status(), h).toBe(200);
    }
  });

  test("galeria: filtro, ver mais e visualizador por teclado", async ({ page }) => {
    await page.goto("/#galeria");
    await page.getByRole("button", { name: "Ambientes" }).click();
    await expect(page.getByRole("button", { name: "Ambientes" })).toHaveAttribute("aria-pressed", "true");
    await page.getByRole("button", { name: "Todas" }).click();
    await page.getByRole("button", { name: "Ver mais fotos" }).click();
    await page.getByRole("button", { name: /ampliar foto/i }).first().click();
    const dialogo = page.getByRole("dialog", { name: "Visualizador de fotos" });
    await expect(dialogo).toBeVisible();
    await expect(dialogo).toContainText("Foto 1 de");
    await page.keyboard.press("ArrowRight");
    await expect(dialogo).toContainText("Foto 2 de");
    await page.keyboard.press("Escape");
    await expect(dialogo).toBeHidden();
    // o foco volta para a foto que abriu o visualizador (A11Y-03)
    await expect(page.getByRole("button", { name: /ampliar foto/i }).first()).toBeFocused();
  });

  test("mapa do Google só carrega depois do clique (LGPD-04)", async ({ page }) => {
    const pedidosGoogle: string[] = [];
    page.on("request", (r) => r.url().includes("google.") && pedidosGoogle.push(r.url()));
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    expect(pedidosGoogle).toEqual([]);
    await expect(page.locator("#como-chegar iframe")).toHaveCount(0);
    await page.getByRole("button", { name: "Mostrar mapa" }).click();
    await expect(page.locator("#como-chegar iframe")).toHaveCount(1);
  });

  test("nenhum cookie é gravado sem ação do visitante (LGPD-03/04)", async ({ page, context }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    expect(await context.cookies()).toEqual([]);
    expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0);
  });

  test("link pular para o conteúdo é o primeiro foco (A11Y-03)", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: "Pular para o conteúdo" })).toBeFocused();
  });

  test("foto principal com prioridade e demais em lazy (PERF-02)", async ({ page }) => {
    await page.goto("/");
    const hero = page.locator(".abertura img");
    await expect(hero).toHaveAttribute("fetchpriority", "high");
    await expect(hero).toHaveAttribute("loading", "eager");
    const lazy = await page.locator("#galeria img").evaluateAll((is) => is.every((i) => i.getAttribute("loading") === "lazy"));
    expect(lazy).toBe(true);
  });
});

test.describe("celular", () => {
  test("menu abre, leva à seção e fecha", async ({ page, isMobile }) => {
    test.skip(!isMobile, "só no celular");
    await page.goto("/");
    await page.getByRole("button", { name: "Menu" }).click();
    await page.getByRole("navigation", { name: "Principal" }).getByRole("link", { name: "Como chegar" }).click();
    await expect(page).toHaveURL(/#como-chegar$/);
    await expect(page.getByRole("button", { name: "Menu" })).toHaveAttribute("aria-expanded", "false");
  });

  test("botão fixo de WhatsApp aparece ao rolar e tem 44px ou mais (UX-05)", async ({ page, isMobile }) => {
    test.skip(!isMobile, "só no celular");
    await page.goto("/");
    const fixo = page.locator(".whatsapp-fixo");
    await expect(fixo).toHaveAttribute("data-oculto", "true");
    await page.locator("#galeria").scrollIntoViewIfNeeded();
    await expect(fixo).toHaveAttribute("data-oculto", "false");
    const caixa = await fixo.locator("a").boundingBox();
    expect(caixa!.height).toBeGreaterThanOrEqual(44);
  });
});

test.describe("servidor e segurança", () => {
  test("cabeçalhos de segurança presentes (SEG-21)", async ({ request }) => {
    const r = await request.get("/");
    const h = r.headers();
    expect(h["content-security-policy"]).toContain("script-src 'self'");
    expect(h["content-security-policy"]).not.toContain("unsafe-inline");
    expect(h["content-security-policy"]).toContain("frame-ancestors 'none'");
    expect(h["x-content-type-options"]).toBe("nosniff");
    expect(h["x-frame-options"]).toBe("DENY");
    expect(h["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(h["permissions-policy"]).toContain("camera=()");
  });

  test("página inexistente responde 404 de verdade com página útil (EXT-05, UX-19)", async ({ page }) => {
    const r = await page.goto("/pagina-que-nao-existe/");
    expect(r!.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Página não encontrada");
    await expect(page.getByRole("link", { name: "Ir para a página inicial" })).toBeVisible();
  });

  test("arquivos sensíveis não ficam expostos (SEG-25)", async ({ request }) => {
    for (const c of ["/.env", "/.env.local", "/.git/config", "/.htaccess", "/../package.json", "/%2e%2e/package.json", "/_next/"]) {
      const r = await request.get(c);
      expect([400, 404], c).toContain(r.status());
      expect(await r.text(), c).not.toMatch(/NEXT_PUBLIC|\[core\]|"dependencies"/);
    }
  });

  test("sem source maps publicados (SEG-25)", async ({ request, page }) => {
    await page.goto("/");
    const scripts = await page.locator("script[src]").evaluateAll((s) => s.map((x) => x.getAttribute("src")!));
    for (const s of scripts) {
      const corpo = await (await request.get(s)).text();
      expect(corpo).not.toContain("sourceMappingURL");
      expect((await request.get(`${s}.map`)).status()).toBe(404);
    }
  });

  test("sitemap e robots", async ({ request }) => {
    expect(await (await request.get("/robots.txt")).text()).toContain("Sitemap:");
    expect(await (await request.get("/sitemap.xml")).text()).toContain("/privacidade/");
  });

  test("CSP bloqueia script injetado na página (SEG-11, SEG-27)", async ({ page }) => {
    const violacoes: string[] = [];
    page.on("console", (m) => m.text().includes("Content Security Policy") && violacoes.push(m.text()));
    await page.goto("/");
    const executou = await page.evaluate(async () => {
      const s = document.createElement("script");
      s.textContent = "window.__injetado = true";
      document.body.appendChild(s);
      await new Promise((r) => setTimeout(r, 100));
      return (window as unknown as { __injetado?: boolean }).__injetado === true;
    });
    expect(executou).toBe(false);
    expect(violacoes.length).toBeGreaterThan(0);
  });

  test("URL com script ou SQL não é refletida na página (SEG-11, SEG-27)", async ({ request }) => {
    for (const c of ["/%3Cscript%3Ealert(1)%3C/script%3E/", "/?q=%3Cscript%3Ealert(1)%3C/script%3E", "/?id=1'%20OR%20'1'='1"]) {
      const corpo = await (await request.get(c)).text();
      expect(corpo, c).not.toContain("<script>alert(1)</script>");
      expect(corpo, c).not.toContain("OR '1'='1");
    }
  });

  test("métodos que não são GET são recusados", async ({ request }) => {
    expect((await request.post("/", { data: "x" })).status()).toBe(405);
  });
});

test("página de privacidade tem os itens da LGPD-01", async ({ page }) => {
  await page.goto("/privacidade/");
  for (const t of ["Quais dados são tratados", "Por quanto tempo", "Com quem os dados são compartilhados", "Seus direitos", "Termos de uso"]) {
    await expect(page.getByRole("heading", { name: new RegExp(t) })).toBeVisible();
  }
  const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
  expect(r.violations.map((v) => v.id)).toEqual([]);
});
