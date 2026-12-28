/** dist 검사: 사이트맵 경로와 404, 제목·canonical·sitemap, 내부 링크와 앵커, 검색 인덱스, 민감정보 패턴. */
import { existsSync, globSync, readFileSync } from 'node:fs';
import { routes } from '../src/lib/routes.ts';

const SITE = 'https://junk1901.github.io';
const errors: string[] = [];
const check = (ok: unknown, message: string) => {
  if (!ok) errors.push(message);
};
const read = (route: string) => {
  const file = `dist${route}index.html`;
  return existsSync(file) ? readFileSync(file, 'utf8') : '';
};
const pages = new Map(routes.map((r) => [r, read(r)]));
const htmlFiles = globSync('dist/**/*.html').map((f) => f.replaceAll('\\', '/'));
check(
  htmlFiles.length === routes.length + 1,
  `HTML ${htmlFiles.length}개 (예상 ${routes.length + 1}개)`,
);
check(existsSync('dist/404.html'), '404.html 없음');

const sitemap = globSync('dist/sitemap-*.xml')
  .map((f) => readFileSync(f, 'utf8'))
  .join('');
const titles = new Set<string>();
const descriptions = new Set<string>();
let links = 0;
for (const [route, html] of pages) {
  if (!html) {
    errors.push(`${route}: 페이지 없음`);
    continue;
  }
  const title = html.match(/<title>([^<]+)/)?.[1];
  const description = html.match(/name="description" content="([^"]+)/)?.[1];
  check(title && !titles.has(title), `${route}: 제목이 없거나 중복`);
  check(description && !descriptions.has(description), `${route}: 설명이 없거나 중복`);
  if (title) titles.add(title);
  if (description) descriptions.add(description);
  check(html.includes(`rel="canonical" href="${SITE}${route}"`), `${route}: canonical 오류`);
  check(sitemap.includes(`<loc>${SITE}${route}</loc>`), `${route}: sitemap 누락`);
  check((html.match(/<h1[\s>]/g) ?? []).length === 1, `${route}: h1이 하나가 아님`);
  check(
    !/\{\{|undefined|NaN|\[object/.test(html.replace(/<script[\s\S]*?<\/script>/g, '')),
    `${route}: 치환되지 않은 값`,
  );

  for (const [, raw] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const url = new URL(raw!.replaceAll('&amp;', '&'), SITE + route);
    if (url.origin !== SITE) continue;
    links += 1;
    const path = decodeURIComponent(url.pathname);
    if (path.endsWith('/')) {
      const target = pages.get(path);
      check(target, `${route}: 깨진 링크 ${raw}`);
      if (target && url.hash)
        check(
          target.includes(`id="${decodeURIComponent(url.hash.slice(1))}"`),
          `${route}: 없는 앵커 ${raw}`,
        );
    } else check(existsSync(`dist${path}`), `${route}: 없는 파일 ${raw}`);
  }
}
check(existsSync('dist/pagefind/pagefind.js'), 'Pagefind 인덱스 없음');

// 비공개 증적으로 분류한 저장소의 링크가 새어 나오지 않는지 확인한다.
const all = [...pages.values()].join('\n');
check(
  !all.includes('github.com/junk1901/enterprise-knowledge-ai'),
  '비공개 EKA 저장소 링크가 노출됨',
);

const secrets: Record<string, RegExp> = {
  'AWS access key': /\b(?:AKIA|ASIA)[0-9A-Z]{16}\b/,
  ARN: /\barn:aws[\w-]*:/,
  'GitHub token': /\b(?:gh[pousr]_\w{30,}|github_pat_\w{20,})/,
  'private key': /-----BEGIN [A-Z ]*PRIVATE KEY/,
  이메일: /[\w.+-]+@(?!users\.noreply)[\w-]+\.(?:com|net|kr|org)\b/,
  전화번호: /\b01[016789][-. ]?\d{3,4}[-. ]?\d{4}\b/,
  'IP 주소': /\b(?:(?:25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(?:25[0-5]|2[0-4]\d|1?\d?\d)\b/,
};
const scanned = [
  ...globSync('dist/**/*.{html,json,xml,txt,svg}'),
  ...globSync('{src,scripts,tests,docs,.github}/**/*.{ts,mts,astro,mdx,mmd,css,md,yml}'),
  'README.md',
  'AGENTS.md',
].map((f) => f.replaceAll('\\', '/'));
for (const file of scanned) {
  if (file === 'scripts/validate-build.mts') continue;
  // SVG 좌표열은 IP 주소처럼 보이므로 path 데이터만 제외한다.
  const text = readFileSync(file, 'utf8').replaceAll(/\sd="[^"]*"/g, '');
  for (const [name, re] of Object.entries(secrets))
    if (re.test(text)) errors.push(`${file}: ${name} 패턴 발견 (값은 출력하지 않음)`);
}

if (errors.length) {
  console.error(errors.map((e) => `- ${e}`).join('\n'));
  console.error(`빌드 검사 실패: ${errors.length}건`);
  process.exit(1);
}
console.log(
  `빌드 검사 통과: ${routes.length}개 경로와 404, 내부 참조 ${links}개, 민감정보 검사 ${scanned.length}개 파일`,
);
