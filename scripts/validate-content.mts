/** 콘텐츠 참조 검사: 개수, 경로, 지표·증적·관련 사례 참조, 측정 조건, 공개 상태, 파일 존재. */
import { existsSync, globSync, readFileSync } from 'node:fs';
import { basename } from 'node:path';
import { parse } from 'yaml';
import { diagrams } from '../src/data/diagrams.ts';
import { evidence, type Evidence } from '../src/data/evidence.ts';
import { metrics, type Metric } from '../src/data/metrics.ts';
import { profile } from '../src/data/profile.ts';
import { experience } from '../src/data/resume.ts';
import { caseIds, projectIds, routes } from '../src/lib/routes.ts';

const errors: string[] = [];
const check = (ok: unknown, message: string) => {
  if (!ok) errors.push(message);
};

interface Meta {
  caseId?: string;
  projectId?: string;
  order: number;
  metricIds: string[];
  evidenceIds: string[];
  relatedCaseIds: string[];
}
const load = (dir: string) =>
  globSync(`src/content/${dir}/*.mdx`).map((file) => {
    const raw = readFileSync(file, 'utf8').replaceAll('\r\n', '\n');
    const [, front = '', body = ''] = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) ?? [];
    return { id: basename(file, '.mdx'), raw, body, data: parse(front) as Meta };
  });
const projects = load('projects');
const cases = load('troubleshooting');
const same = (a: string[], b: string[]) => [...a].sort().join() === [...b].sort().join();

check(
  same(
    projects.map((p) => p.id),
    projectIds,
  ),
  '프로젝트 slug가 사이트맵과 다릅니다',
);
check(
  same(
    cases.map((c) => c.id),
    caseIds,
  ),
  '사례 slug가 사이트맵과 다릅니다',
);
check(routes.length === 25 && new Set(routes).size === 25, '경로가 25개가 아닙니다');

const tsIds = cases.map((c) => c.data.caseId!);
check(new Set(tsIds).size === cases.length, 'caseId가 중복됩니다');
for (const c of cases) {
  check(projectIds.includes(c.data.projectId!), `${c.id}: 없는 프로젝트 ${c.data.projectId}`);
  check(
    c.data.caseId === `TS-${String(c.data.order).padStart(2, '0')}`,
    `${c.id}: order와 caseId 불일치`,
  );
  const parent = projects.find((p) => p.id === c.data.projectId);
  check(
    parent?.data.relatedCaseIds.includes(c.data.caseId!),
    `${c.id}: 프로젝트가 역참조하지 않음`,
  );
}

const required = {
  projects: [
    'Overview',
    'My Contributions',
    'Key Results',
    'Requirements',
    'Architecture',
    'Design Decisions',
    'Implementation',
    'Troubleshooting',
    'Validation',
    'Retrospective',
    'Evidence',
  ],
  cases: [
    'Summary & Impact',
    'Reproduction',
    'Investigation',
    'Root Cause',
    'Resolution',
    'Verification',
    'Prevention',
    'Evidence',
  ],
};
for (const [docs, sections] of [
  [projects, required.projects],
  [cases, required.cases],
] as const)
  for (const doc of docs) {
    const heads = [...doc.body.matchAll(/^## (.+)$/gm)].map((m) => m[1]!);
    for (const s of sections)
      check(
        heads.some((h) => h.startsWith(s)),
        `${doc.id}: '${s}' 섹션 없음`,
      );
    for (const id of doc.data.metricIds) check(id in metrics, `${doc.id}: 없는 지표 ${id}`);
    for (const id of doc.data.evidenceIds) check(id in evidence, `${doc.id}: 없는 증적 ${id}`);
    for (const id of doc.data.relatedCaseIds)
      check(tsIds.includes(id), `${doc.id}: 없는 사례 ${id}`);
    for (const [, id] of doc.raw.matchAll(/\{\{([\w-]+)\}\}|<M id="([\w-]+)"/g))
      if (id) check(id in metrics, `${doc.id}: 없는 지표 토큰 ${id}`);
    for (const [, id] of doc.raw.matchAll(/<DiagramViewer id="([^"]+)"/g))
      check(id! in diagrams, `${doc.id}: 없는 구조도 ${id}`);
  }
for (const e of experience) {
  check(projectIds.includes(e.projectId), `resume: 없는 프로젝트 ${e.projectId}`);
  for (const [, id] of e.bullets.join(' ').matchAll(/\{\{([\w-]+)\}\}/g))
    check(id! in metrics, `resume: 없는 지표 ${id}`);
}

for (const [id, m] of Object.entries<Metric>(metrics)) {
  check(m.display && !/NaN|undefined/.test(m.display), `지표 ${id}: 표시값 오류`);
  check(m.unit.trim() && m.condition.trim(), `지표 ${id}: 단위 또는 측정 조건 없음`);
  check(projectIds.includes(m.project), `지표 ${id}: 없는 프로젝트`);
  for (const e of m.evidenceIds) check(e in evidence, `지표 ${id}: 없는 증적 ${e}`);
  check(m.evidenceIds.length, `지표 ${id}: 증적 없음`);
}
for (const [id, e] of Object.entries<Evidence>(evidence))
  check((e.visibility === 'public') === Boolean(e.url), `증적 ${id}: 공개 상태와 링크가 맞지 않음`);
for (const id of Object.keys(diagrams)) {
  check(existsSync(`src/assets/diagram-sources/${id}.mmd`), `구조도 ${id}: 원본 없음`);
  for (const t of ['light', 'dark'])
    check(existsSync(`public/diagrams/${id}-${t}.svg`), `구조도 ${id}: ${t} SVG 없음`);
}
if (profile.resumePdf)
  check(existsSync(`public${profile.resumePdf}`), '이력서 PDF 파일이 없습니다');

if (errors.length) {
  console.error(errors.map((e) => `- ${e}`).join('\n'));
  console.error(`콘텐츠 검사 실패: ${errors.length}건`);
  process.exit(1);
}
console.log(
  `콘텐츠 검사 통과: 프로젝트 ${projects.length}, 사례 ${cases.length}, 지표 ${Object.keys(metrics).length}, 증적 ${Object.keys(evidence).length}`,
);
