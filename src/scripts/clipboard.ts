async function copy(text: string, button: HTMLElement, done: string) {
  const before = button.textContent;
  try {
    await navigator.clipboard.writeText(text);
    button.textContent = done;
  } catch {
    button.textContent = '복사 실패';
  }
  setTimeout(() => (button.textContent = before), 1600);
}

document.querySelectorAll<HTMLElement>('.prose pre').forEach((pre) => {
  const wrap = document.createElement('div');
  wrap.className = 'code-block';
  pre.replaceWith(wrap);
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'copy-btn no-print';
  button.textContent = '복사';
  button.setAttribute('aria-live', 'polite');
  button.addEventListener('click', () => void copy(pre.innerText, button, '복사됨'));
  wrap.append(button, pre);
});

document.querySelectorAll<HTMLElement>('.prose > :is(h2, h3)[id]').forEach((h) => {
  const a = document.createElement('a');
  a.className = 'anchor no-print';
  a.href = `#${h.id}`;
  a.textContent = '#';
  a.setAttribute('aria-label', `${h.textContent} 섹션 링크`);
  h.append(a);
});
