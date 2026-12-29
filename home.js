// Silent videos play while they are on screen. Without this file, every video keeps the browser's own controls.
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const loops = [...document.querySelectorAll('video[loop]')];
const held = new Set(calm ? loops : []);
const start = (v) => { v.preload = 'auto'; v.play().catch(() => {}); };
const seen = new Set();
const watch = new IntersectionObserver((es) => es.forEach((e) => {
  const v = e.target;
  if (e.isIntersecting) { seen.add(v); if (!held.has(v)) start(v); } else { seen.delete(v); v.pause(); }
}), { threshold: 0.2 });
loops.forEach((v) => { v.controls = false; watch.observe(v); });

document.querySelectorAll('[data-stop]').forEach((b) => {
  const vs = b.dataset.stop ? [...document.querySelectorAll(b.dataset.stop)] : [b.parentElement.querySelector('video')];
  const show = () => {
    const off = held.has(vs[0]);
    if (b.dataset.stop) b.textContent = off ? 'Play the animations' : 'Pause the animations';
    else { b.setAttribute('aria-pressed', off); b.setAttribute('aria-label', off ? 'Play video' : 'Pause video'); }
  };
  b.hidden = false;
  b.onclick = () => {
    const off = held.has(vs[0]);
    vs.forEach((v) => { if (off) { held.delete(v); if (seen.has(v)) start(v); } else { held.add(v); v.pause(); } });
    show();
  };
  show();
});

// The two campaign films have sound, so they wait for a tap.
document.querySelectorAll('.reel').forEach((r) => {
  const v = r.querySelector('video'), b = r.querySelector('.play');
  v.controls = false; b.hidden = false;
  b.onclick = () => { r.classList.add('on'); v.controls = true; v.play(); v.focus(); };
  v.onended = () => { r.classList.remove('on'); v.controls = false; v.load(); };
});
