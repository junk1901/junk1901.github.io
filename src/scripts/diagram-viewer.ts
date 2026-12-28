document.querySelectorAll<HTMLElement>('[data-diagram]').forEach((figure) => {
  const dialog = figure.querySelector<HTMLDialogElement>('dialog');
  const home = figure.querySelector<HTMLElement>('[data-diagram-home]');
  const stage = figure.querySelector<HTMLElement>('[data-diagram-stage]');
  const svg = home?.querySelector('svg');
  if (!dialog || !home || !stage || !svg) return;
  const base = svg.viewBox.baseVal.width;
  let scale = 1;
  const zoom = (next: number) => {
    scale = Math.min(3, Math.max(0.5, next));
    svg.style.width = `${base * scale}px`;
    dialog.querySelector('[data-zoom-value]')!.textContent = `${Math.round(scale * 100)}%`;
  };

  figure.querySelector('[data-diagram-open]')!.addEventListener('click', () => {
    // SVG를 복제하면 마커 id가 겹치므로 같은 노드를 옮겼다가 되돌린다.
    home.style.minHeight = `${home.offsetHeight}px`;
    stage.append(svg);
    dialog.showModal();
    zoom(1);
  });
  dialog.addEventListener('close', () => {
    svg.style.width = '';
    home.append(svg);
    home.style.minHeight = '';
  });
  dialog.querySelector('[data-zoom-in]')!.addEventListener('click', () => zoom(scale + 0.25));
  dialog.querySelector('[data-zoom-out]')!.addEventListener('click', () => zoom(scale - 0.25));
  dialog.querySelector('[data-diagram-close]')!.addEventListener('click', () => dialog.close());
});
