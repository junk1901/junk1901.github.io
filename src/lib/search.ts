export interface SearchItem {
  url: string;
  title: string;
  description: string;
  keywords: string;
}

/** Pagefind가 놓치는 한국어 합성어를 위한 제목·키워드 부분 문자열 검색. */
export function substringSearch(items: SearchItem[], query: string): SearchItem[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return items.filter((item) => {
    const text = `${item.title} ${item.description} ${item.keywords}`.toLowerCase();
    return words.every((w) => text.includes(w));
  });
}
