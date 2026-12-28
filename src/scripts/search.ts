import { substringSearch, type SearchItem } from '../lib/search.ts';

interface PagefindResult {
  data(): Promise<{ url: string; excerpt: string; meta: Record<string, string> }>;
}
interface Pagefind {
  init(): Promise<void>;
  debouncedSearch(q: string): Promise<{ results: PagefindResult[] } | null>;
}

let ready = false;

export function initSearch(dialog: HTMLDialogElement) {
  if (ready) return;
  ready = true;

  const input = dialog.querySelector<HTMLInputElement>('input')!;
  const status = dialog.querySelector<HTMLElement>('[data-search-status]')!;
  const list = dialog.querySelector<HTMLElement>('[data-search-results]')!;
  const hint = status.textContent;

  const index: Promise<SearchItem[]> = fetch('/search-index.json').then((r) =>
    r.ok ? (r.json() as Promise<SearchItem[]>) : [],
  );
  // Pagefind 인덱스는 빌드 후에만 존재한다. 개발 서버에서는 제목·키워드 검색만 동작한다.
  const path = '/pagefind/pagefind.js';
  const pagefind: Promise<Pagefind | null> = import(/* @vite-ignore */ path).then(
    async (m: Pagefind) => (await m.init(), m),
    () => null,
  );

  function row(url: string, title: string, body: string, html: boolean) {
    const li = document.createElement('li');
    const a = document.createElement('a');
    const strong = document.createElement('strong');
    const span = document.createElement('span');
    a.href = url;
    strong.textContent = title;
    // Pagefind 발췌는 우리가 빌드한 HTML에서 나오며 <mark>만 포함하도록 이스케이프되어 있다.
    if (html) span.innerHTML = body;
    else span.textContent = body;
    a.append(strong, span);
    li.append(a);
    return li;
  }

  let latest = '';
  async function run() {
    const q = input.value.trim();
    latest = q;
    if (!q) {
      list.replaceChildren();
      status.textContent = hint;
      return;
    }
    try {
      const [items, pf] = await Promise.all([index.catch(() => []), pagefind]);
      const found = pf ? await pf.debouncedSearch(q) : { results: [] };
      if (!found || latest !== q) return;
      const full = await Promise.all(found.results.slice(0, 12).map((r) => r.data()));
      if (latest !== q) return;

      const seen = new Set<string>();
      const rows: HTMLElement[] = [];
      const add = (url: string, title: string, body: string, html: boolean) => {
        if (seen.has(url)) return;
        seen.add(url);
        rows.push(row(url, title, body, html));
      };
      const titled = substringSearch(items, q);
      for (const i of titled.filter((i) => i.title.toLowerCase().includes(q.toLowerCase())))
        add(i.url, i.title, i.description, false);
      for (const d of full) {
        const known = items.find((i) => i.url === d.url);
        add(d.url, known?.title ?? d.meta['title'] ?? d.url, d.excerpt, true);
      }
      for (const i of titled) add(i.url, i.title, i.description, false);

      list.replaceChildren(...rows);
      const scope = pf ? '' : ' (개발 서버: 제목과 키워드만 검색)';
      status.textContent = rows.length
        ? `${rows.length}개 결과${scope}`
        : `'${q}'에 맞는 결과가 없습니다. 더 짧은 단어나 기술명으로 검색해 보세요.${scope}`;
    } catch {
      status.textContent = '검색을 실행하지 못했습니다. 페이지를 새로고침한 뒤 다시 시도하세요.';
    }
  }

  input.addEventListener('input', () => void run());
  dialog.querySelector('[data-search-close]')!.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
  if (input.value) void run();
}
