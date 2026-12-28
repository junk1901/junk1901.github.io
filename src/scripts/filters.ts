import { matches, parseQuery, toQuery, type FilterState } from '../lib/filter.ts';

const bar = document.querySelector<HTMLElement>('[data-filter]');
if (bar) init(bar);

function init(bar: HTMLElement) {
  const input = bar.querySelector<HTMLInputElement>('input')!;
  const count = bar.querySelector<HTMLElement>('[data-count]')!;
  const reset = bar.querySelector<HTMLButtonElement>('[data-reset]')!;
  const chips = [...bar.querySelectorAll<HTMLButtonElement>('[data-tag]')];
  const all = chips.map((c) => c.dataset['tag']!).filter(Boolean);
  const items = [...document.querySelectorAll<HTMLElement>('[data-item]')];
  const groups = [...document.querySelectorAll<HTMLElement>('[data-group]')];
  const empty = document.querySelector<HTMLElement>('[data-empty]')!;
  let state: FilterState = parseQuery(location.search, all);

  function render() {
    const active = state.tags.length > 0 || state.q !== '';
    let visible = 0;
    for (const el of items) {
      const show = matches(
        { tags: (el.dataset['tags'] ?? '').split(','), text: el.dataset['text'] ?? '' },
        state,
      );
      el.hidden = !show;
      if (show) visible += 1;
    }
    for (const g of groups) {
      const onlyDefault = g.dataset['group'] === 'default-only';
      g.hidden = onlyDefault ? active : !g.querySelector('[data-item]:not([hidden])');
    }
    for (const c of chips) {
      const tag = c.dataset['tag']!;
      c.setAttribute('aria-pressed', String(tag ? state.tags.includes(tag) : !state.tags.length));
    }
    count.textContent = `${visible}개`;
    reset.hidden = !active;
    empty.hidden = visible > 0;
    if (document.activeElement !== input) input.value = state.q;
  }
  function set(next: FilterState, push: boolean) {
    state = next;
    history[push ? 'pushState' : 'replaceState'](null, '', location.pathname + toQuery(state));
    render();
  }

  for (const c of chips)
    c.addEventListener('click', () => {
      const tag = c.dataset['tag']!;
      const tags = !tag
        ? []
        : state.tags.includes(tag)
          ? state.tags.filter((t) => t !== tag)
          : [...state.tags, tag];
      set({ ...state, tags }, true);
    });
  input.addEventListener('input', () => set({ ...state, q: input.value.trim() }, false));
  const clear = () => {
    input.value = '';
    set({ tags: [], q: '' }, true);
    input.focus();
  };
  reset.addEventListener('click', clear);
  empty.querySelector('button')?.addEventListener('click', clear);
  addEventListener('popstate', () => {
    state = parseQuery(location.search, all);
    input.value = state.q;
    render();
  });
  render();
}
