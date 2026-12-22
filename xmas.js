/* Christmas snow and lights. To switch off after the season, set christmas: false in products.js */
(() => {
  if (window.INK && window.INK.christmas === false) { document.body.classList.add('noxmas'); return }
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const css = document.createElement('style');
  css.textContent = '#snow{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:25}' +
    '.lights{position:absolute;left:0;right:0;top:100%;height:16px;display:flex;justify-content:space-around;pointer-events:none;border-top:1px solid rgba(160,130,80,.5)}' +
    '.lights i{width:7px;height:11px;border-radius:50%;background:var(--c);box-shadow:0 0 9px 2px var(--c);animation:tw 1.8s ease-in-out infinite alternate;animation-delay:var(--d)}' +
    '@keyframes tw{from{opacity:.35}to{opacity:1}}@media(prefers-reduced-motion:reduce){.lights i{animation:none}}';
  document.head.append(css);
  const head = document.querySelector('header');
  if (head) {
    if (getComputedStyle(head).position === 'static') head.style.position = 'relative';
    const l = document.createElement('div'); l.className = 'lights'; l.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < (innerWidth < 700 ? 14 : 34); i++) {
      const b = document.createElement('i');
      b.style.setProperty('--c', ['#ffc44d', '#ff5a4f', '#ffe9b0', '#3fbf7f'][i % 4]);
      b.style.setProperty('--d', (i % 5) * .35 + 's');
      l.append(b);
    }
    head.append(l);
  }
  const c = document.createElement('canvas'); c.id = 'snow'; c.setAttribute('aria-hidden', 'true'); document.body.append(c);
  const x = c.getContext('2d');
  let w, h, flakes = [], on = !calm.matches, raf = 0, last = 0;
  try { if (localStorage.getItem('ic-snow') === 'off') on = false } catch (e) {}
  const size = () => {
    const r = Math.min(devicePixelRatio || 1, 2); w = innerWidth; h = innerHeight;
    c.width = w * r; c.height = h * r; x.setTransform(r, 0, 0, r, 0, 0);
    flakes = Array.from({ length: w < 700 ? 30 : 70 }, () => ({ x: Math.random() * w, y: Math.random() * h, r: 1.2 + Math.random() * 2.6, v: 18 + Math.random() * 34, p: Math.random() * 6.3 }));
  };
  const draw = t => {
    const d = Math.min(.05, (t - last) / 1000 || 0); last = t;
    x.clearRect(0, 0, w, h);
    x.fillStyle = 'rgba(226,238,255,.92)'; x.strokeStyle = 'rgba(95,125,165,.4)'; x.lineWidth = .8;
    for (const f of flakes) {
      f.y += f.v * d; f.p += d; f.x += Math.sin(f.p) * 14 * d;
      if (f.y > h + 5) { f.y = -5; f.x = Math.random() * w }
      x.beginPath(); x.arc(f.x, f.y, f.r, 0, 6.3); x.fill(); x.stroke();
    }
    raf = requestAnimationFrame(draw);
  };
  const run = () => {
    cancelAnimationFrame(raf); x.clearRect(0, 0, w, h);
    if (on) { last = performance.now(); raf = requestAnimationFrame(draw) }
    document.querySelectorAll('[data-snow]').forEach(b => b.textContent = on ? 'Stop snow' : 'Let it snow');
  };
  document.querySelectorAll('[data-snow]').forEach(b => b.onclick = () => {
    on = !on; try { localStorage.setItem('ic-snow', on ? 'on' : 'off') } catch (e) {} run();
  });
  addEventListener('resize', size); size(); run();
})();
