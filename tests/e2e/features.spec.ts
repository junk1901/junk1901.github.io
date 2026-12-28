import { expect, test } from '@playwright/test';

test('테마 선택이 새로고침과 페이지 이동 뒤에도 유지된다', async ({ page }) => {
  await page.goto('/');
  const html = page.locator('html');
  await expect(html).toHaveAttribute('data-theme', 'dark');
  const toggle = page.locator('[data-theme-toggle]');
  await toggle.click();
  await expect(html).toHaveAttribute('data-theme', 'light');
  await expect(toggle).toBeFocused();
  await expect(toggle).toHaveAttribute('aria-label', '다크 테마로 전환');
  await page.reload();
  await expect(html).toHaveAttribute('data-theme', 'light');
  await page.goto('/projects/foglio/');
  await expect(html).toHaveAttribute('data-theme', 'light');
});

for (const [query, url] of [
  ['복구', '/troubleshooting/backup-restore-integrity/'],
  ['장애', '/troubleshooting/'],
  ['가상화', '/projects/network/'],
  ['Kubernetes', '/projects/momfit/'],
  ['Terraform', '/projects/foglio/'],
  ['OIDC', '/troubleshooting/github-oidc-failure/'],
  ['CrashLoopBackOff', '/troubleshooting/crashloopbackoff/'],
] as const)
  test(`검색: ${query}`, async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Control+k');
    const dialog = page.getByRole('dialog', { name: '사이트 검색' });
    await expect(dialog.getByRole('searchbox')).toBeFocused();
    await dialog.getByRole('searchbox').fill(query);
    await expect(dialog.locator(`a[href="${url}"]`)).toBeVisible();
    await expect(dialog.getByRole('status')).toContainText('개 결과');
  });

test('검색: 빈 결과, Escape, 포커스 복귀', async ({ page }) => {
  await page.goto('/about/');
  const open = page.locator('[data-search-open]');
  await open.click();
  const dialog = page.getByRole('dialog', { name: '사이트 검색' });
  await dialog.getByRole('searchbox').fill('zzqqxx');
  await expect(dialog.getByRole('status')).toContainText('맞는 결과가 없습니다');
  await dialog.getByRole('searchbox').fill('');
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(open).toBeFocused();
});

test('프로젝트 필터: OR, 검색, URL 복원, 뒤로 가기, 초기화', async ({ page }) => {
  await page.goto('/projects/');
  const cards = page.locator('[data-item]:visible');
  await expect(cards).toHaveCount(5);
  await page.getByRole('button', { name: 'AI', exact: true }).click();
  await expect(cards).toHaveCount(2);
  await expect(page.locator('#foundations')).toBeHidden();
  await page.getByRole('button', { name: 'Network', exact: true }).click();
  await expect(cards).toHaveCount(3);
  await expect(page).toHaveURL(/tag=AI%2CNetwork/);
  await page.reload();
  await expect(cards).toHaveCount(3);
  await page.goBack();
  await expect(cards).toHaveCount(2);
  await page.locator('[data-filter] input').fill('없는기술');
  await expect(page.getByText('조건에 맞는 프로젝트가 없습니다.')).toBeVisible();
  await page.getByRole('button', { name: '필터 초기화' }).click();
  await expect(cards).toHaveCount(5);
});

test('사례 필터: 분류별 개수와 대표 영역 숨김', async ({ page }) => {
  await page.goto('/troubleshooting/?tag=Recovery');
  const cards = page.locator('[data-item]:visible');
  await expect(cards).toHaveCount(5);
  await expect(page.locator('#featured')).toBeHidden();
  await page.getByRole('button', { name: 'All', exact: true }).click();
  await expect(cards).toHaveCount(14);
  await expect(page.locator('#featured')).toBeVisible();
  await page.locator('[data-filter] input').fill('momfit');
  await expect(cards).toHaveCount(2);
});

test('모바일 메뉴: 열기, Escape, 이동', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const summary = page.locator('.mobile-nav summary');
  await summary.click();
  const nav = page.getByRole('navigation', { name: '모바일 메뉴' });
  await expect(nav).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(nav).toBeHidden();
  await expect(summary).toBeFocused();
  await summary.press('Enter');
  await nav.getByRole('link', { name: 'Resume' }).click();
  await expect(page).toHaveURL('/resume/');
});

test('목차가 현재 섹션을 표시하고 헤더에 가리지 않는다', async ({ page }) => {
  await page.goto('/projects/eka/');
  const toc = page.getByRole('navigation', { name: '목차', exact: true });
  await toc.getByRole('link', { name: 'Validation' }).click();
  await expect(toc.getByRole('link', { name: 'Validation' })).toHaveAttribute(
    'aria-current',
    'location',
  );
  await expect
    .poll(async () => (await page.locator('#validation').boundingBox())!.y)
    .toBeGreaterThan(60);
});

test('코드 복사', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/projects/momfit/');
  await page.getByRole('button', { name: '복사' }).click();
  await expect(page.getByRole('button', { name: '복사됨' })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('kind: ImagePolicy');
});

test('구조도 확대와 닫기', async ({ page }) => {
  await page.goto('/projects/foglio/');
  await page.getByRole('button', { name: '크게 보기' }).click();
  const dialog = page.getByRole('dialog', { name: /크게 보기/ });
  await expect(dialog.locator('svg').first()).toBeVisible();
  await dialog.getByRole('button', { name: '확대' }).click();
  await expect(dialog.getByRole('status')).toHaveText('125%');
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(page.locator('[data-diagram-home] svg')).toBeVisible();
});

test('건너뛰기 링크', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: '본문으로 건너뛰기' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main')).toBeFocused();
});

test('PDF와 이메일은 자료와 동의가 없는 동안 표시하지 않는다', async ({ page }) => {
  await page.goto('/resume/');
  await expect(page.getByText('PDF 이력서 다운로드')).toHaveCount(0);
  await expect(page.locator('a[href^="mailto:"]')).toHaveCount(0);
});

test.describe('JavaScript 없이', () => {
  test.use({ javaScriptEnabled: false });
  test('본문, 링크, 목록이 보이고 동작하지 않는 버튼은 숨는다', async ({ page }) => {
    await page.goto('/troubleshooting/');
    await expect(page.locator('[data-item]').first()).toBeVisible();
    await expect(page.locator('[data-filter]')).toBeHidden();
    await expect(page.locator('[data-search-open]')).toBeHidden();
    await page.goto('/projects/foglio/');
    await expect(page.locator('#evidence')).toBeVisible();
    await expect(page.locator('[data-diagram-home] svg')).toBeVisible();
  });
});
