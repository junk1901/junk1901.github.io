const menu = document.querySelector<HTMLDetailsElement>('.mobile-nav');
const dialog = document.querySelector<HTMLDialogElement>('#search');

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu?.open) {
    menu.open = false;
    menu.querySelector('summary')?.focus();
  }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    void openSearch();
  }
});
document.addEventListener('click', (e) => {
  if (menu?.open && !menu.contains(e.target as Node)) menu.open = false;
});
menu?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => (menu.open = false)));
document
  .querySelectorAll('[data-search-open]')
  .forEach((b) => b.addEventListener('click', () => void openSearch()));

async function openSearch() {
  if (!dialog || dialog.open) return;
  dialog.showModal();
  // 검색 코드는 처음 열 때만 내려받는다.
  const { initSearch } = await import('./search.ts');
  initSearch(dialog);
}
