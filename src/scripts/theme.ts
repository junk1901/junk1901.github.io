const root = document.documentElement;
const button = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');

function sync() {
  const light = root.dataset['theme'] === 'light';
  button?.setAttribute('aria-label', light ? '다크 테마로 전환' : '라이트 테마로 전환');
  if (meta) meta.content = light ? '#f8fafc' : '#0c111b';
}

button?.addEventListener('click', () => {
  root.dataset['theme'] = root.dataset['theme'] === 'light' ? 'dark' : 'light';
  try {
    localStorage.setItem('theme', root.dataset['theme']);
  } catch {
    // 저장소를 쓸 수 없어도 현재 페이지의 테마 전환은 유지한다.
  }
  sync();
});
sync();
