import { describe, expect, it } from 'vitest';
import { fill, metrics } from '../../src/data/metrics.ts';
import { apply, imageSize, sourceBuild } from '../../src/data/measurements/foglio.ts';
import { security } from '../../src/data/measurements/eka.ts';
import { matches, parseQuery, toQuery } from '../../src/lib/filter.ts';
import { barWidth, formatDuration, reduction } from '../../src/lib/metrics.ts';
import { substringSearch } from '../../src/lib/search.ts';

describe('지표 계산이 기획서의 표기와 같다', () => {
  it('감소율', () => {
    expect(imageSize.rows.map((r) => reduction(r.before, r.after))).toEqual([82.1, 82.9]);
    expect(sourceBuild.rows.map((r) => reduction(r.before, r.after))).toEqual([89.6, 83.2]);
    expect(() => reduction(0, 1)).toThrow(RangeError);
  });
  it('합계', () => {
    expect(apply.byStack.reduce((n, s) => n + s.count, 0)).toBe(apply.total);
    expect(security.rows.reduce((n, r) => n + r.count, 0)).toBe(120);
  });
  it('표시값', () => {
    expect(formatDuration(554)).toBe('9분 14초');
    expect(metrics['foglio-apply'].display).toBe('43개 / 9분 14초');
    expect(metrics['foglio-image-reduction'].display).toBe('82~83%');
    expect(metrics['foglio-rollback'].display).toBe('10~15초');
    expect(metrics['eka-rto'].display).toBe('79초');
    expect(metrics['eka-load-p95'].display).toBe('68.86초');
    expect(metrics['momfit-pod-recovery'].display).toBe('11~14초');
    expect(metrics['network-manual'].display).toBe('10~15분');
    expect(metrics['network-auto'].display).toBe('2~3분');
  });
  it('토큰 치환은 없는 지표에서 실패한다', () => {
    expect(fill('RTO {{eka-rto}}')).toBe('RTO 79초');
    expect(() => fill('{{nope}}')).toThrow('Unknown metric');
  });
  it('막대는 0~100% 안에 있다', () => {
    expect([barWidth(-1, 10), barWidth(5, 10), barWidth(20, 10)]).toEqual([0, 50, 100]);
  });
});

describe('필터', () => {
  const tags = ['Cloud', 'AI', 'CI/CD'];
  it('URL을 왕복하고 모르는 값은 버린다', () => {
    const state = { tags: ['Cloud', 'CI/CD'], q: 'Argo CD' };
    expect(parseQuery(toQuery(state), tags)).toEqual(state);
    expect(parseQuery('?tag=Cloud,Cloud,bad', tags)).toEqual({ tags: ['Cloud'], q: '' });
    expect(toQuery({ tags: [], q: ' ' })).toBe('');
  });
  it('분류는 OR, 검색어는 AND', () => {
    const item = { tags: ['Cloud'], text: 'Foglio Terraform EKS' };
    expect(matches(item, { tags: ['AI', 'Cloud'], q: '' })).toBe(true);
    expect(matches(item, { tags: ['AI'], q: '' })).toBe(false);
    expect(matches(item, { tags: ['Cloud'], q: 'eks terraform' })).toBe(true);
    expect(matches(item, { tags: ['Cloud'], q: 'eks flux' })).toBe(false);
  });
});

it('부분 문자열 검색은 한국어 합성어 안쪽도 찾는다', () => {
  const items = [{ url: '/x/', title: '서버가상화', description: '', keywords: '' }];
  expect(substringSearch(items, '가상화')).toHaveLength(1);
  expect(substringSearch(items, ' ')).toHaveLength(0);
});
