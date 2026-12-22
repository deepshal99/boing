// Real recordings, mixed quietly. Nothing plays until the player presses a button.
const files = { engine: 'engine.wav', skid: 'skid.wav', crowd: 'crowd.mp3', cheer: 'cheer.mp3', jump: 'jump.mp3', boing: 'boing.mp3', pop: 'pop.mp3', inflate: 'inflate.mp3', hit0: 'hit02.mp3', hit1: 'hit05.mp3', hit2: 'hit07.mp3', hit3: 'hit10.mp3' };
export function makeSound() {
  let ctx, out, buf = {}, loops = {}, tunes = {}, tune = null, musicOn = localStorage.getItem('boing.music') !== 'off', on = localStorage.getItem('boing.sound') !== 'off';
  const loop = (name, gain) => { if (!buf[name] || loops[name]) return; const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = buf[name]; s.loop = true; g.gain.value = gain; s.connect(g).connect(out); s.start(); loops[name] = { s, g }; };
  // Music streams from two files and fades between them.
  const music = name => { tune = name; if (!ctx) return; if (name && !tunes[name]) { const el = new Audio(`assets/snd/${name}.mp3`), g = ctx.createGain(); el.loop = true; g.gain.value = 0; ctx.createMediaElementSource(el).connect(g).connect(out); tunes[name] = { el, g }; }
    for (const k in tunes) { const { el, g } = tunes[k], live = k === name && musicOn && on; g.gain.setTargetAtTime(live ? (k === 'match' ? 0.17 : 0.24) : 0, ctx.currentTime, 0.35); if (live) el.play().catch(() => {}); else setTimeout(() => { if (tune !== k || !musicOn || !on) el.pause(); }, 1500); } };
  return {
    music, get musicOn() { return musicOn; }, toggleMusic() { musicOn = !musicOn; localStorage.setItem('boing.music', musicOn ? 'on' : 'off'); music(tune); return musicOn; },
    get on() { return on; },
    async start() { if (ctx) { ctx.resume(); return; } ctx = new AudioContext(); out = ctx.createGain(); out.gain.value = on ? 0.7 : 0; const lim = ctx.createDynamicsCompressor(); out.connect(lim).connect(ctx.destination); music(tune); await Promise.all(Object.entries(files).map(async ([k, f]) => { try { buf[k] = await ctx.decodeAudioData(await (await fetch('assets/snd/' + f)).arrayBuffer()); } catch (e) { console.warn('sound', f, e.message); } })); loop('engine', 0); loop('skid', 0); loop('crowd', 0.12); },
    toggle() { on = !on; localStorage.setItem('boing.sound', on ? 'on' : 'off'); if (out) out.gain.setTargetAtTime(on ? 0.7 : 0, ctx.currentTime, 0.05); music(tune); return on; },
    play(name, gain = 1, rate = 1) { if (!ctx || !buf[name] || !on) return; const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = buf[name]; s.playbackRate.value = rate * (0.96 + Math.random() * 0.08); g.gain.value = Math.min(1, gain); s.connect(g).connect(out); s.start(); },
    drive(speed, load, slip, live) { if (!loops.engine) return; const t = ctx.currentTime; loops.engine.s.playbackRate.setTargetAtTime(0.55 + speed / 30 * 1.15 + load * 0.12, t, 0.06); loops.engine.g.gain.setTargetAtTime(live ? 0.05 + load * 0.07 + speed / 30 * 0.05 : 0, t, 0.08); if (loops.skid) loops.skid.g.gain.setTargetAtTime(live ? Math.min(0.12, Math.max(0, slip - 4) * 0.016) : 0, t, 0.05); },
    pause(p) { if (!ctx) return; p ? ctx.suspend() : ctx.resume(); for (const k in tunes) if (p) tunes[k].el.pause(); if (!p) music(tune); },
  };
}
