import { fill } from '../data/metrics.ts';
import { skillGroups } from '../data/skills.ts';
import { getCases, getProjects } from '../lib/content.ts';
import type { SearchItem } from '../lib/search.ts';

export async function GET() {
  const pages: SearchItem[] = [
    { url: '/', title: 'Home', description: '이상준 소개와 대표 결과', keywords: '홈 메인' },
    {
      url: '/about/',
      title: 'About',
      description: '성장 과정, 학력, 교육, 엔지니어링 관점',
      keywords: '소개 경력 SeSAC 솔데스크',
    },
    {
      url: '/skills/',
      title: 'Skills',
      description: '기술군별 경험과 근거 프로젝트',
      keywords: skillGroups.flatMap((g) => [g.title, ...g.project, ...g.lab]).join(' '),
    },
    {
      url: '/projects/',
      title: 'Projects',
      description: '프로젝트 5개 목록',
      keywords: '프로젝트',
    },
    {
      url: '/troubleshooting/',
      title: 'Troubleshooting',
      description: '문제 해결 사례 10개 목록',
      keywords: '장애 문제 해결 사례',
    },
    { url: '/resume/', title: 'Resume', description: '웹 이력서', keywords: '이력서 자격증 학력' },
  ];
  for (const { id, data } of await getProjects())
    pages.push({
      url: `/projects/${id}/`,
      title: data.title,
      description: data.description,
      keywords: [data.headline, data.role, ...data.tags, ...data.tech].join(' '),
    });
  for (const { id, data } of await getCases())
    pages.push({
      url: `/troubleshooting/${id}/`,
      title: `${data.caseId} ${data.title}`,
      description: fill(data.description),
      keywords: [data.titleKo, ...data.categories, ...data.tech, data.problem].join(' '),
    });
  return Response.json(pages);
}
