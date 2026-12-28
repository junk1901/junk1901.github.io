import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { routes } from '../../src/lib/routes.ts';

const widths = [320, 390, 768, 1024, 1280, 1440];

for (const route of [...routes, '/not-a-page/']) {
  const missing = route === '/not-a-page/';

  test(`${route} 직접 방문, 새로고침, 가로 넘침`, async ({ page }) => {
    const problems: string[] = [];
    page.on('pageerror', (e) => problems.push(e.message));
    page.on('response', (r) => {
      if (r.status() >= 400 && !r.url().endsWith(route)) problems.push(`${r.status()} ${r.url()}`);
    });
    expect((await page.goto(route))!.status()).toBe(missing ? 404 : 200);
    expect((await page.reload())!.status()).toBe(missing ? 404 : 200);
    await expect(page.locator('h1')).toHaveCount(1);
    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, `${width}px`).toBeLessThanOrEqual(0);
    }
    expect(problems).toEqual([]);
  });

  for (const theme of ['dark', 'light'])
    test(`${route} axe (${theme})`, async ({ page }) => {
      await page.addInitScript((t) => localStorage.setItem('theme', t), theme);
      await page.goto(route);
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      const { violations } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'])
        .analyze();
      expect(
        violations.map(
          (v) =>
            `${v.id}: ${v.nodes
              .slice(0, 3)
              .map((n) => n.target)
              .join(' | ')}`,
        ),
      ).toEqual([]);
    });
}
