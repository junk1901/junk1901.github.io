const links = [...document.querySelectorAll<HTMLAnchorElement>('[data-toc] a')];
const headings = [...document.querySelectorAll<HTMLElement>('.prose > h2[id]')];

function update() {
  const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
  const passed = headings.filter((h) => h.getBoundingClientRect().top < 140);
  const current = atEnd ? headings.at(-1) : passed.at(-1);
  for (const a of links) {
    if (current && a.hash === `#${current.id}`) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current');
  }
}
let queued = false;
addEventListener(
  'scroll',
  () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      update();
    });
  },
  { passive: true },
);
update();
