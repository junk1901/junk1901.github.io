export interface FilterState {
  tags: string[];
  q: string;
}

export function parseQuery(search: string, allowed: readonly string[]): FilterState {
  const params = new URLSearchParams(search);
  const tags = (params.get('tag') ?? '').split(',').filter((t) => allowed.includes(t));
  return { tags: [...new Set(tags)], q: (params.get('q') ?? '').trim() };
}

export function toQuery({ tags, q }: FilterState): string {
  const params = new URLSearchParams();
  if (tags.length) params.set('tag', tags.join(','));
  if (q.trim()) params.set('q', q.trim());
  const s = params.toString();
  return s ? `?${s}` : '';
}

/** 카테고리는 OR, 검색어(공백 구분)는 AND. */
export function matches(item: { tags: string[]; text: string }, { tags, q }: FilterState): boolean {
  const text = item.text.toLowerCase();
  return (
    (!tags.length || tags.some((t) => item.tags.includes(t))) &&
    q
      .toLowerCase()
      .split(/\s+/)
      .every((word) => text.includes(word))
  );
}
