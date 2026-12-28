/**
 * Mermaid 원본을 라이트/다크 SVG로 미리 렌더링한다. 원본을 바꿨을 때만 실행한다.
 * 색은 tokens.css에서 읽으므로 디자인 토큰과 어긋나지 않는다.
 */
import { globSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from '@playwright/test';

const SRC = 'src/assets/diagram-sources';
const css = readFileSync('src/styles/tokens.css', 'utf8');
const [darkCss = '', lightCss = ''] = css.split("[data-theme='light']");
const palette = (block: string) =>
  Object.fromEntries([...block.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})/g)].map((m) => [m[1], m[2]]));
const themes = { dark: palette(darkCss), light: palette(lightCss) };

const browser = await chromium.launch();
const page = await browser.newPage();
// 글자 폭을 실제 사이트 글꼴로 재야 상자가 잘리지 않는다.
const font = pathToFileURL('node_modules/pretendard/dist/web/variable/pretendardvariable.css').href;
writeFileSync('node_modules/.diagram.html', `<link rel="stylesheet" href="${font}"><p>가A</p>`);
await page.goto(pathToFileURL('node_modules/.diagram.html').href);
await page.addScriptTag({ path: 'node_modules/mermaid/dist/mermaid.min.js' });

for (const file of globSync('**/*.mmd', { cwd: SRC })) {
  const id = file.replaceAll('\\', '/').replace(/\.mmd$/, '');
  const source = readFileSync(`${SRC}/${id}.mmd`, 'utf8');
  for (const [theme, c] of Object.entries(themes)) {
    const classes = ['compute', 'network', 'data', 'cicd', 'security', 'external']
      .map(
        (k) =>
          `classDef ${k} fill:${c['elevated']},stroke:${c[`k-${k}`]},stroke-width:2px,color:${c['text-primary']}`,
      )
      .join('\n');
    const svg = await page.evaluate(
      async ({ code, c, domId }) => {
        const family = "'Pretendard Variable', Pretendard, 'Malgun Gothic', sans-serif";
        await document.fonts.load(`500 16px 'Pretendard Variable'`);
        // @ts-expect-error 브라우저 전역으로 주입한 mermaid
        const mermaid = window.mermaid;
        mermaid.initialize({
          startOnLoad: false,
          theme: 'base',
          fontFamily: family,
          htmlLabels: false,
          flowchart: {
            htmlLabels: false,
            curve: 'basis',
            nodeSpacing: 34,
            rankSpacing: 52,
            padding: 14,
          },
          themeVariables: {
            fontFamily: family,
            fontSize: '16px',
            lineColor: c['text-secondary'],
            textColor: c['text-primary'],
            primaryColor: c['elevated'],
            primaryTextColor: c['text-primary'],
            primaryBorderColor: c['control-border'],
            clusterBkg: 'transparent',
            clusterBorder: c['control-border'],
            titleColor: c['text-secondary'],
            edgeLabelBackground: c['surface'],
          },
        });
        return (await mermaid.render(domId, code)).svg as string;
      },
      { code: `${source}\n${classes}`, c, domId: `d-${id.replace('/', '-')}` },
    );
    const out = `public/diagrams/${id}-${theme}.svg`;
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, svg);
  }
  console.log('rendered', id);
}
await browser.close();
