// Phone and tablet controls: a stick under the left thumb, buttons under the right.
export function makeTouch(onFirst) {
  const $ = id => document.getElementById(id), t = { on: false, x: 0, y: 0, jump: false, boost: false, power: false, taps: {} }, base = $('stick'), knob = base.firstElementChild; let id = null, ox = 0, oy = 0;
  const wake = () => { if (t.on) return; t.on = true; document.body.classList.add('touch'); onFirst?.(); };
  if (matchMedia('(pointer: coarse)').matches && !matchMedia('(any-pointer: fine)').matches) wake(); addEventListener('touchstart', wake, { passive: true });
  const zone = $('view'), R = 58, move = e => { let x = e.clientX - ox, y = e.clientY - oy; const m = Math.hypot(x, y); if (m > R) { ox += x * (1 - R / m); oy += y * (1 - R / m); x *= R / m; y *= R / m; base.style.transform = `translate(${ox}px,${oy}px)`; } knob.style.transform = `translate(${x}px,${y}px)`; const f = v => Math.abs(v) < 0.14 ? 0 : (v - Math.sign(v) * 0.14) / 0.86; t.x = f(x / R); t.y = -f(y / R); };
  zone.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' || id !== null || e.clientX > innerWidth * 0.6) return; id = e.pointerId; zone.setPointerCapture(id); ox = e.clientX; oy = e.clientY; base.style.transform = `translate(${ox}px,${oy}px)`; base.classList.add('held'); move(e); });
  zone.addEventListener('pointermove', e => { if (e.pointerId === id) move(e); });
  const end = e => { if (e.pointerId !== id) return; id = null; t.x = t.y = 0; knob.style.transform = ''; base.classList.remove('held'); }; zone.addEventListener('pointerup', end); zone.addEventListener('pointercancel', end);
  for (const [el, k] of [['jump', 'jump'], ['tank', 'boost'], ['pow', 'power']]) { const b = $(el), set = v => e => { if (e.pointerType === 'mouse' && !t.on) return; e.preventDefault(); t[k] = v; if (v) { t.taps[k] = 1; b.setPointerCapture(e.pointerId); } b.classList.toggle('down', v); }; b.addEventListener('pointerdown', set(true)); b.addEventListener('pointerup', set(false)); b.addEventListener('pointercancel', set(false)); }
  addEventListener('contextmenu', e => { if (t.on) e.preventDefault(); });
  t.clear = () => { t.x = t.y = 0; t.jump = t.boost = t.power = false; t.taps = {}; }; return t;
}
