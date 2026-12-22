import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';
import { makeSim, sag, DT, BR, RIDE } from './sim.js';
import { makeRival, levels } from './rival.js';
import { makeReplay } from './replay.js';
import { makeTouch } from './touch.js';
import { dist, normal, L, W, H } from './arena.js';
import { tune, } from './tune.js';
import { buildWorld, themes, YEL, RED } from './worlds.js';
import { soft, stepSoft, ripple, vinyl } from './look.js';
import { makeCar, makeBall, makeFx } from './actors.js';
import { makeSound } from './sound.js';

const $ = id => document.getElementById(id), q = new URLSearchParams(location.search), clamp = THREE.MathUtils.clamp, first = { ...tune };
Object.assign(tune, JSON.parse(localStorage.getItem('boing.tune') || '{}'));
let renderer; try { renderer = new THREE.WebGLRenderer({ canvas: $('view'), antialias: true, powerPreference: 'high-performance' }); } catch { $('fail').hidden = false; $('fail').textContent = 'Boing needs WebGL. Try the latest Chrome, Edge, Safari or Firefox.'; throw new Error('no webgl'); }
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1;
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(68, 1, 0.15, 900), sun = new THREE.DirectionalLight('#fff', 2.5), fill = new THREE.HemisphereLight(), sound = makeSound(), sim = makeSim(Date.now() & 0xffff);
sun.castShadow = true; Object.assign(sun.shadow.camera, { left: -58, right: 58, top: 48, bottom: -48, near: 5, far: 150 }); sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.06; scene.add(sun, sun.target, fill);

const load = new GLTFLoader(), glb = f => load.loadAsync('assets/' + f).then(g => g.scene), env = {}, pm = new THREE.PMREMGenerator(renderer);
const [carM, ballM, seatM, logoM] = await Promise.all(['car.glb', 'ball.glb', 'seats.glb', 'logo.glb'].map(glb));
const seats = { parts: [], materials: [] }; seatM.updateMatrixWorld(true); seatM.traverse(o => { if (o.isMesh) { const g = o.geometry.clone().applyMatrix4(o.matrixWorld), c = o.material.color; g.userData.keep = true; seats.parts.push(g); seats.materials.push(Math.max(c.r, c.g, c.b) - Math.min(c.r, c.g, c.b) > 0.15); } });
async function light(name) { if (!env[name]) { const t = await new HDRLoader().loadAsync(`assets/${name}.hdr`); t.mapping = THREE.EquirectangularReflectionMapping; env[name] = pm.fromEquirectangular(t).texture; t.dispose(); } return env[name]; }
const cars = [makeCar(carM, YEL), makeCar(carM, YEL)], ball = makeBall(ballM), fx = makeFx(scene); scene.add(cars[0].group, cars[1].group, ball.group);
const logo = new THREE.Group(); [...logoM.children].sort((a, b) => a.position.x - b.position.x).forEach((o, i) => { o.traverse(m => { if (m.isMesh) { m.material = vinyl({ color: [YEL, RED, '#2fb8ff', YEL, RED][i], envMapIntensity: 0.6 }); m.material.onBeforeCompile = () => {}; m.material.customProgramCacheKey = () => 'logo'; m.castShadow = true; } }); o.userData.y = o.position.y; logo.add(o); }); logo.position.set(0, 2.4, 0); scene.add(logo);

// ------------------------------------------------------------------ world
let world, key = themes[q.get('world')] ? q.get('world') : localStorage.getItem('boing.world') || 'castle'; if (!themes[key]) key = 'castle';
async function setWorld(k) { const T = themes[k], e = await light(T.env); key = k; localStorage.setItem('boing.world', k); if (world) { scene.remove(world.group); world.dispose(); } world = buildWorld(k, { seats }); scene.add(world.group); scene.environment = e; scene.environmentIntensity = T.amb; sun.color.set(T.sun[0]); sun.intensity = T.sun[1]; sun.position.set(...T.sun[2]); fill.color.set(T.fill[0]); fill.groundColor.set(T.fill[1]); fill.intensity = T.fill[2]; T.teams.forEach((c, i) => { cars[i].paint.get('paint')?.color.set(c); document.body.style.setProperty('--team' + i, c); }); [...$('worlds').children].forEach(b => b.setAttribute('aria-checked', b.dataset.k === k)); }
for (const k in themes) { const b = document.createElement('button'); b.textContent = themes[k].name; b.dataset.k = k; b.setAttribute('role', 'radio'); b.onclick = () => setWorld(k); $('worlds').append(b); }
let level = levels[localStorage.getItem('boing.level')] ? localStorage.getItem('boing.level') : 'normal'; const rival = makeRival(sim, 1, level, Date.now() % 9999 + 1), stand = makeRival(sim, 0, 'hard', 7), replay = makeReplay(sim);
function setLevel(k) { level = k; localStorage.setItem('boing.level', k); rival.set(k); [...$('levels').children].forEach(b => b.setAttribute('aria-checked', b.dataset.k === k)); }
for (const k in levels) { const b = document.createElement('button'); b.textContent = levels[k].name; b.dataset.k = k; b.setAttribute('role', 'radio'); b.onclick = () => setLevel(k); $('levels').append(b); } setLevel(level);

// ------------------------------------------------------------------ input
const down = new Set(), tap = {}; let ballCam = localStorage.getItem('boing.ballcam') === '1', padOld = [];
const use = ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'ShiftLeft', 'ShiftRight', 'KeyE', 'KeyQ'];
addEventListener('keydown', e => { if (e.metaKey || e.ctrlKey || e.altKey) return; if (state === 'play' && use.includes(e.code)) e.preventDefault(); if (e.repeat) return; down.add(e.code); if (e.code === 'Space') tap.jump = 1; if (e.code === 'KeyE') tap.power = 1; action(e.code); });
addEventListener('keyup', e => down.delete(e.code)); addEventListener('blur', () => { down.clear(); touch.clear(); if ((state === 'play' || state === 'replay') && !auto) pause(); });
const touch = makeTouch(); $('halt').onclick = () => pause(); addEventListener('pointerdown', e => { if (state === 'replay' && e.target.id !== 'halt') skip(); if (state === 'title') sound.start(); }, true);
$('view').addEventListener('pointerdown', () => $('view').focus());
function action(c) { if (state === 'replay' && (c === 'Space' || c === 'Enter')) { skip(); tap.jump = 0; return; } if (c === 'Escape') state === 'play' || state === 'replay' ? pause() : state === 'pause' && resume(); if (c === 'KeyT') showTune(); if (c === 'KeyM') sound.toggle(); if (state !== 'play') return; if (c === 'KeyC') { ballCam = !ballCam; localStorage.setItem('boing.ballcam', ballCam ? '1' : '0'); } if (c === 'KeyR') mode === 'free' ? sim.dropBall() : 0; }
let steerKey = 0, heldDrive = 0, heldPitch = false;      // holding W through a jump keeps the nose level; press it again in the air to tip
function readInput(dt) {
  const I = sim.input, k = (...c) => c.some(x => down.has(x)) ? 1 : 0; let drive = k('KeyW', 'ArrowUp') - k('KeyS', 'ArrowDown'), st = k('KeyD', 'ArrowRight') - k('KeyA', 'ArrowLeft'); steerKey += clamp(st - steerKey, -dt * (st ? 9 : 14), dt * (st ? 9 : 14)); if (sim.car.ground > 1 || drive !== heldDrive && !drive) heldDrive = drive; let steer = steerKey, pitch = drive === heldDrive ? 0 : drive, aim = drive, jump = k('Space'), boost = k('ShiftLeft', 'ShiftRight'), drift = k('KeyQ'), power = k('KeyE');
  const g = navigator.getGamepads?.().find(p => p && p.connected && p.mapping === 'standard'); if (g) { const b = i => g.buttons[i]?.pressed, dz = v => Math.abs(v) < 0.14 ? 0 : (v - Math.sign(v) * 0.14) / 0.86, x = dz(g.axes[0]), y = dz(g.axes[1]), t = g.buttons[7].value - g.buttons[6].value; if (Math.abs(t) > 0.05) drive = t; if (x) steer = x; if (y) pitch = -y; if (x || y || Math.abs(t) > 0.05) aim = -y; jump ||= b(0); boost ||= b(1); drift ||= b(2); power ||= b(5); const was = i => padOld[i]; if (b(3) && !was(3)) action('KeyC'); if (b(9) && !was(9)) action('Escape'); if (b(8) && !was(8)) action('KeyR'); if (b(0) && !was(0) && state !== 'play') document.querySelector('#card:not([hidden]) button, #menu:not([hidden]) #play')?.click(); padOld = g.buttons.map(o => o.pressed); }
  if (touch.on) { if (touch.x || touch.y) { steer = touch.x; drive = Math.abs(touch.y) < 0.2 && Math.abs(touch.x) > 0.3 ? 0.6 : clamp(touch.y * 1.5, -1, 1); aim = pitch = touch.y; if (sim.car.ground > 1) heldPitch = true; else if (Math.abs(touch.y) < 0.2) heldPitch = false; if (heldPitch) pitch = 0; } jump ||= touch.jump; boost ||= touch.boost; power ||= touch.power; for (const k in touch.taps) tap[k] = 1; touch.taps = {}; }
  I.drive = clamp(drive, -1, 1); I.steer = clamp(steer, -1, 1); I.pitch = clamp(pitch, -1, 1); I.aim = clamp(aim, -1, 1); I.jump = !!(jump || tap.jump); I.boost = !!boost; I.drift = !!drift; I.power = !!(power || tap.power);
}

// ------------------------------------------------------------------ flow
// title, play, replay, pause, over. Modes: match (against the rival), run (three minutes alone), free (practice).
const LONG = +q.get('time') || 180;
let state = 'title', was = 'play', mode = 'match', score = [0, 0], clock = LONG, extra = false, wait = 0, slow = 1, auto = q.has('auto'), freeze = 0, seen = JSON.parse(localStorage.getItem('boing.seen') || '{}');
const names = ['Belly Flop', 'Balloons', 'Trampoline', 'Puncture', 'Bubble', 'Slingshot'], icons = ['<svg viewBox="0 0 52 52"><path d="M26 4v18h9L26 34 17 22h9z"/><path d="M4 42q11-10 22 0t22 0v6H4z"/></svg>', '<svg viewBox="0 0 52 52"><ellipse cx="17" cy="16" rx="10" ry="12.5"/><ellipse cx="36" cy="15" rx="10" ry="12.5"/><path d="M16 29h2.5l7 17h-2.6zM35 28h2.5l-9 18h-2.6z"/></svg>', '<svg viewBox="0 0 52 52"><path d="M26 3 36 16h-6v11h-8V16h-6z"/><ellipse cx="26" cy="38" rx="22" ry="7"/><rect x="7" y="40" width="5" height="9" rx="2"/><rect x="40" y="40" width="5" height="9" rx="2"/></svg>',
  '<svg viewBox="0 0 52 52"><path fill-rule="evenodd" d="M26 8C12 8 2 16 2 26s10 18 24 18 24-8 24-18S40 8 26 8zm0 8 3.4 5.4L36 19l-2 5.6 7 2.4-7 2.2 2 5.8-6.600-2.400L26 38l-3.400-5.400L16 35l2-5.800-7-2.200 7-2.400L16 19l6.600 2.400z"/></svg>', '<svg viewBox="0 0 52 52"><path fill-rule="evenodd" d="M26 3a23 23 0 1 0 0 46 23 23 0 0 0 0-46zm0 5a18 18 0 1 1 0 36 18 18 0 0 1 0-36z"/><path d="M14 24c1-6 5-10 11-11l.6 3.600c-4 .8-7 3.600-8 7.800z"/></svg>', '<svg viewBox="0 0 52 52"><path d="M23 50V33C14 31 9 24 9 13h6c0 8 4 14 11 14s11-6 11-14h6c0 11-5 18-14 20v17z"/><path d="M8 4h8v7H8zM36 4h8v7h-8zM15 6l11 8 11-8v4L26 19 15 10z"/></svg>'];
const show = (id, on) => { $(id).hidden = !on; };
function start(m) {
  mode = m; score = [0, 0]; clock = LONG; extra = false; sim.n = m === 'match' ? 2 : 1; sim.reset(); rival.reset(); state = 'play'; logo.visible = false; wipe = null; $('veil').style.opacity = 0; slow = 1; soft.uParty.value = 0;
  show('menu', false); show('card', false); show('hud', true); $('hud').classList.remove('again'); $('clock').hidden = m === 'free'; $('gb').hidden = m !== 'match'; text('ga', 0); text('gb', 0); sound.start(); sound.music('match'); $('view').focus(); steerKey = 0; kickoff();
}
function kickoff() { sim.kickoff(); snap(); replay.clear(); camReady = false; freeze = 0.75; wait = 0; state = 'play'; $('hud').classList.remove('again'); }
function title() { state = 'title'; logo.visible = true; show('menu', true); show('hud', false); show('card', false); sim.n = 1; sim.reset(); sim.place(9.5, 5.2, 0.5); sim.ball.p.splice(0, 3, -9.5, BR, 5.5); snap(); sound.music('menu'); $('play').focus({ focusVisible: false }); }
// after a goal: show it again, then kick off
function goalOver() { if (mode === 'free' || replay.now - replay.first < 40) return next(); cut(() => { state = 'replay'; soft.uParty.value = 0; $('hud').classList.add('again'); const at = goalAt; re = { t: Math.max(replay.first, at - 165), at, end: Math.min(replay.now - 2, at + 40), side: sim.ball.p[2] > 0 ? -1 : 1, dir: sim.scored, look: null, shot: (score[0] + score[1]) % 2, cheered: false }; }); }
function next() { if ((mode === 'run' && clock <= 0) || extra) return finish(); if (state === 'replay') soft.uParty.value = 0; kickoff(); }
function skip() { if (state === 'replay' && !wipe) cut(next); }
// a quick soft cover while the picture changes
let wipe = null, re = null, goalAt = 0; const cut = fn => { wipe = { t: 0, fn }; };
function stepWipe(dt) { if (!wipe) return; wipe.t += dt / 0.16; if (wipe.t >= 1 && wipe.fn) { const f = wipe.fn; wipe.fn = null; f(); if (!wipe) return; } $('veil').style.opacity = Math.max(0, wipe.t < 1 ? wipe.t : 2 - wipe.t).toFixed(2); if (wipe.t >= 2) wipe = null; }
const CREDITS = `Models\nCar: Kenney (CC0), edited\nFootball: Smirnoff Alexander (CC BY 3.0), edited\nStadium seats: Zsky (CC BY 3.0), edited\n\nSounds, from OpenGameArt, edited\nCrowd: Gregor Quendel (CC BY 4.0)\nTyres, jumps, bounces: qubodup (CC BY 3.0)\nMusic: Joth, skrjablin (CC0)\nBalloons: AntumDeluge (CC0)\nEngine: domasx2 (CC0)\nHits: rubberduck (CC0)\n\nSky and room light: Poly Haven (CC0)\nLettering: Titan One (OFL)\nThree.js (MIT)`;
const KEYS = [['W A S D', 'Drive and steer'], ['Shift', 'Boost'], ['Space', 'Jump. Again in the air to roll'], ['Q', 'Drift'], ['E', 'Power'], ['C', 'Watch the ball'], ['R', 'New ball, in practice']], TOUCH = [['Left thumb', 'Drive and steer'], ['Arrow', 'Jump. Again in the air to roll'], ['Boost', 'Go faster. White lines refill it'], ['Picture', 'Power']];
function card(t, s, btns, keys) { $('card').classList.remove('long', 'pairs'); $('ct').textContent = t; $('cs').textContent = s; $('cs').hidden = !s; $('keys').innerHTML = keys ? (touch.on ? TOUCH : KEYS).map(([a, b]) => `<div><kbd>${a}</kbd></div><div>${b}</div>`).join('') : ''; $('cb').replaceChildren(...btns.map(([n, f], i) => { const b = document.createElement('button'); b.textContent = n; if (!i) b.className = 'big'; b.onclick = f; return b; })); show('card', true); $('cb').firstChild.focus({ focusVisible: false }); }
function pause() { if (state !== 'pause') was = state; state = 'pause'; sound.pause(true); const flip = (n, on, f) => [n + (on ? ' on' : ' off'), () => { f(); pause(); }]; card('Paused', '', [['Keep playing', resume], ['Start again', () => { sound.pause(false); start(mode); }], flip('Sound', sound.on, sound.toggle), flip('Music', sound.musicOn, sound.toggleMusic), ['Menu', () => { sound.pause(false); title(); }]], true); $('card').classList.add('pairs'); }
function resume() { sound.pause(false); show('card', false); state = was; $('view').focus(); last = performance.now(); }
function finish() {
  state = 'over'; show('hud', false); show('card', false); const [a, b] = score, won = mode === 'run' ? a > 0 : a > b; let head, sub; soft.uParty.value = won ? 1 : 0; if (won) sound.play('cheer', 0.6); sound.music('menu');
  if (mode === 'run') { const best = Math.max(a, +localStorage.getItem('boing.best') || 0); head = a === 1 ? '1 goal' : a + ' goals'; sub = a && a >= best ? 'Your best yet' : 'Best is ' + best; localStorage.setItem('boing.best', best); }
  else { const k = 'boing.row.' + level, row = won ? (+localStorage.getItem(k) || 0) + 1 : 0; localStorage.setItem(k, row); head = won ? 'You win' : b - a === 1 ? 'So close' : 'They win'; sub = `${a} to ${b}` + (row > 1 ? `. ${row} in a row` : ''); }
  card(head, sub, [['Again', () => start(mode)], ['Menu', title]]);
}
$('who').onclick = () => { show('menu', false); card('Credits', CREDITS, [['Back', title]]); $('card').classList.add('long'); };
$('play').onclick = () => start('match'); $('solo').onclick = () => start('run'); $('free').onclick = () => start('free');

const RED2 = '#ff5a5f'; let struck = 0;
function events() {
  for (const e of sim.events) {
    const { kind: k, x, y, z, power: p, extra: n, who } = e, mine = who === 0, c = sim.cars[who], near = mine ? 1 : clamp(16 / (Math.hypot(x - sim.car.p[0], z - sim.car.p[2]) + 1), 0.12, 0.8), play = (name, g, rate) => sound.play(name, g * near, rate);
    if (k === 'hit') { struck = p; hitBall(p, x, y, z, n, near); if (p > 9 && mine) shake = Math.min(0.25, p * 0.006); }
    if (k === 'bounce') { ripple(x, y, z, Math.min(1.1, p * 0.036)); ball.hit(p * 0.8, ...n); if (p > 3) sound.play('boing', Math.min(0.5, p * 0.022), 1.25 - Math.min(0.6, p * 0.016)); }
    if (k === 'land') { ripple(c.p[0], c.p[1] - RIDE, c.p[2], Math.min(0.7, 0.2 + p * 0.3)); play('hit2', Math.min(0.35, 0.1 + p * 0.15), 0.6); fx.puff(x, y - 0.8, z, 6, 6, 0.3, '#ffffff', 0.8); }
    if (k === 'bump') { ripple(x, y, z, Math.min(0.9, p * 0.045)); play('hit3', Math.min(0.4, p * 0.02), 0.6); }
    if (k === 'crash') { play('hit1', Math.min(0.8, 0.2 + p * 0.025), 0.65); play('boing', Math.min(0.5, p * 0.02), 0.6); fx.puff(x, y, z, 10, 7, 0.28, '#ffffff', 3); shake = Math.min(0.3, p * 0.01); }
    if (k === 'jump' || k === 'roll') { play('jump', 0.3, k === 'roll' ? 1.25 : 1); fx.puff(x, y - 0.7, z, 5, 4, 0.25, '#ffffff', 0.5); }
    if (k === 'hop') play('jump', 0.4, 0.75);
    if (k === 'flop') { ripple(x, 0, z, -1.7); play('hit0', 0.8, 0.55); play('boing', 0.7, 0.5); shake = 0.3 * near; fx.puff(x, 0.4, z, 22, 14, 0.42, '#ffffff', 2.5); }
    if (k === 'balloons') play('inflate', 0.6); if (k === 'pop') { sound.play('pop', 0.6); fx.puff(x, y + 5, z, 14, 6, 0.24, [RED2, '#2fb8ff', '#ffc21a'][Math.random() * 3 | 0], 2); }
    if (k === 'pad') play('inflate', 0.4, 1.6); if (k === 'spring') { sound.play('boing', 0.8, 0.7); fx.springPad(who); ripple(x, 0, z, 0.6); }
    if (k === 'flat') { play('pop', 0.5, 0.6); play('inflate', 0.5, 0.55); fx.puff(x, 0.3, z, 12, 5, 0.3, '#ffffff', 5); } if (k === 'flatEnd') play('inflate', 0.25, 1.3);
    if (k === 'bubble') play('inflate', 0.45, 1.25); if (k === 'bubblePop') { play('pop', 0.55, 1.2); fx.puff(x, y, z, 16, 8, 0.2, '#d9f4ff', 3); }
    if (k === 'boingOff') { struck = p; ball.hit(p, ...n); play('boing', 0.8, 1.05); fx.puff(x, y, z, 8, 6, 0.24, '#d9f4ff', 2); }
    if (k === 'stretch') play('inflate', 0.3, 0.7); if (k === 'fling') { play('boing', 0.9, 1.35); play('jump', 0.4, 0.7); fx.puff(x, y - 0.4, z, 12, 5, 0.3, '#ffffff', 1.5); if (mine) shake = 0.12; }
    if (mine && k === 'wait') { $('pow').classList.remove('no'); void $('pow').offsetWidth; $('pow').classList.add('no'); }
    if (mine && ['hop', 'balloons', 'pad', 'flat', 'bubble', 'stretch'].includes(k)) { const i = ['hop', 'balloons', 'pad', 'flat', 'bubble', 'stretch'].indexOf(k); seen[i] = (seen[i] || 0) + 1; localStorage.setItem('boing.seen', JSON.stringify(seen)); }
    if (k === 'goal') { const us = n > 0; slow = 0.3; wait = 1.9; goalAt = replay.now; if (us || mode === 'match') { const i = us ? 0 : 1, id = us ? 'ga' : 'gb'; score[i]++; text(id, score[i]); $(id).classList.add('up'); setTimeout(() => $(id).classList.remove('up'), 260); } cheer(x, y, z, us); }
  }
}
function hitBall(p, x, y, z, n, near = 1) { ball.hit(p, ...n); fx.puff(x, y, z, Math.min(10, 2 + p * 0.35), 5, 0.22 + p * 0.007, '#ffffff', 2); sound.play('hit' + (Math.random() * 4 | 0), (0.12 + p * 0.022) * near, 0.8); if (p > 9) sound.play('boing', p * 0.02 * near, 0.85); }
function cheer(x, y, z, us, loud = 1) { soft.uParty.value = us ? 1 : 0.6; sound.play('cheer', (us ? 0.8 : 0.35) * loud); sound.play('boing', 0.8 * loud, 0.6); fx.puff(x, y, z, 30, 13, 0.45, themes[key].teams[us ? 0 : 1], 6); }

// ------------------------------------------------------------------ camera
const cp = new THREE.Vector3(), ca = new THREE.Vector3(), cu = new THREE.Vector3(0, 1, 0), dir = new THREE.Vector3(1, 0, 0), v1 = new THREE.Vector3(), v2 = new THREE.Vector3(), nn = [0, 0, 0]; let camReady = false, shake = 0, fov = 68;
function chase(dt, P, B) {
  const c = sim.car, sp = Math.hypot(...c.v), on = c.ground > 1; v2.set(on ? c.n[0] : 0, on ? c.n[1] : 1, on ? c.n[2] : 0); cu.lerp(v2, 1 - Math.exp(-(on ? 5.5 : 3) * dt)).normalize();
  if (ballCam) v1.copy(B).sub(P).setY(v1.y * 0.25); else { v1.set(...c.f); if (sp > 5) { v2.set(...c.v).divideScalar(sp); const back = v2.dot(v1) < -0.3; if (!on) v1.copy(v2); else if (!back) v1.lerp(v2, 0.35); } }
  v1.addScaledVector(cu, -v1.dot(cu)); if (v1.lengthSq() < 0.02) v1.copy(dir); v1.normalize(); if (!camReady) { dir.copy(v1); cu.set(0, 1, 0); }
  dir.lerp(v1, 1 - Math.exp(-(ballCam ? 9 : on ? 8 : 3.2) * dt)); dir.addScaledVector(cu, -dir.dot(cu)).normalize();
  const back = 7.6 + sp * 0.035, high = 3.15; cp.copy(P).addScaledVector(dir, -back).addScaledVector(cu, high);
  for (let i = 0; i < 3; i++) { const d = dist(cp.x, cp.y, cp.z); if (d > 0.7) break; normal(cp.x, cp.y, cp.z, nn); cp.x += nn[0] * (0.7 - d); cp.y += nn[1] * (0.7 - d); cp.z += nn[2] * (0.7 - d); }
  ca.copy(P).addScaledVector(dir, 7).addScaledVector(cu, 1.5); if (ballCam) { v2.copy(B); v2.y = clamp(v2.y, P.y - 2, P.y + 9); ca.lerp(v2, clamp(12 / Math.max(12, P.distanceTo(B)), 0.25, 0.6)); }
  fov += ((c.boosting ? 80 : 68 + Math.min(sp, 30) * 0.24) - fov) * (1 - Math.exp(-5 * dt)); shake *= Math.exp(-7 * dt); if (shake > 0.004) { cp.x += (Math.random() - 0.5) * shake; cp.y += (Math.random() - 0.5) * shake; }
  cam.position.copy(cp); cam.up.copy(cu); cam.lookAt(ca); cam.fov = fov * (cam.aspect < 1.3 ? 1.15 : 1); cam.updateProjectionMatrix(); camReady = true;
}
const wide = () => cam.aspect < 1.5 ? 1.5 / cam.aspect : 1;
function posed(t) { cam.up.set(0, 1, 0); cam.fov = 2 * Math.atan(Math.tan(17 * Math.PI / 180) * wide()) * 180 / Math.PI; cam.position.set(Math.sin(t * 0.25) * 4, 5.2 + Math.sin(t * 0.4) * 0.3, 28.5); cam.lookAt(0, innerHeight < 480 ? 2.9 : 4.1, 0); cam.updateProjectionMatrix(); logo.children.forEach((o, i) => { const s = Math.max(0, Math.sin(t * 2.4 - i * 0.55)), y = Math.pow(s, 2) * 0.55; o.position.y = o.userData.y + y; o.scale.set(1 + (0.06 - y * 0.12) * (s ? 1 : 0.4), 1 - (0.06 - y * 0.12) * (s ? 1 : 0.4), 1); }); }

// ------------------------------------------------------------------ frame
const three = f => [f(), f(), f()], V3 = () => new THREE.Vector3(), Q4 = () => new THREE.Quaternion(), pp = three(V3), pq = three(Q4), at3 = three(V3), atq = three(Q4), nowQ = Q4(), all = [...sim.cars, sim.ball], [P, P2, B] = at3;      // you, the rival, the ball
function snap() { all.forEach((o, i) => { pp[i].set(...o.p); pq[i].set(...o.q); }); }
let bank = 0, last = performance.now(), T = 0, ratio = Math.min(devicePixelRatio, 2), flip = 1, shown = {}; const cost = { n: 0, sum: 0, worst: [], late: 0 }; const cap = ratio;
function fit() { renderer.setPixelRatio(ratio); renderer.setSize(innerWidth, innerHeight, false); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); } addEventListener('resize', fit);
// Sharpness drops if frames run late, and climbs back once they stop. Each failed climb waits longer before the next.
let calm = 0, patience = 6, climbed = false;
function adapt(ms) { cost.sum += ms; cost.n++; if (ms > 21) cost.late++; if (cost.n < 45) return; const a = cost.sum / cost.n, late = cost.late; cost.sum = cost.n = cost.late = 0; if (T < 2) return;
  if (a > 18.5 && ratio > 0.8) { if (climbed) patience = Math.min(60, patience * 2); climbed = false; calm = 0; ratio = Math.max(0.8, ratio * 0.86); fit(); }
  else if (!late && ratio < cap) { if (++calm >= patience) { calm = 0; climbed = true; ratio = Math.min(cap, ratio * 1.1); fit(); } } else calm = 0; }
const text = (id, v) => { if (shown[id] !== v) { shown[id] = v; $(id).textContent = v; } }, off = (id, v) => { v = v.toFixed(1); if (shown[id] !== v) { shown[id] = v; $(id).style.strokeDashoffset = v; } };
function frame(now) {
  requestAnimationFrame(frame); const ms = now - last; last = now; const dt = Math.min(ms / 1000, 0.05); if (document.hidden) return; tick(dt); if (ms < 200) { adapt(ms); if (cost.worst.length < 4000) cost.worst.push(ms); }
}
const still = I => Object.assign(I, { drive: 0, boost: false, jump: false, power: false, drift: false });
function tick(dt, draw = true) {
  if (state === 'pause') { readInput(dt); if (draw) renderer.render(scene, cam); return; }
  T += dt; readInput(dt); stepWipe(dt); const live = state === 'play', shows = state === 'replay'; let who = sim.cars, what = sim.ball, pace = dt;
  if (live) {
    freeze = Math.max(0, freeze - dt); slow += (1 - slow) * (1 - Math.exp(-dt * (wait > 1.2 ? 0.8 : 5))); pace = dt * slow; bank += pace; let n = 0;
    while (bank >= DT && n++ < 8) {
      bank -= DT; if (freeze > 0) sim.cars.forEach(c => still(c.input)); else { if (auto) stand.think(DT); if (sim.n > 1) rival.think(DT); }
      snap(); sim.step(); tap.jump = tap.power = 0; if (!auto) sim.input.jump = sim.input.jump && !!(down.has('Space') || padOld[0] || touch.jump); events(); replay.record(struck); struck = 0;
    }
    if (n > 8) bank = 0;
    if (wait > 0) { wait -= dt; if (wait <= 0) { wait = 0; if (!wipe) goalOver(); } }
    else if (mode !== 'free' && !freeze && !extra && !wipe && !sim.scored) { clock -= dt; if (clock <= 0) { clock = 0; if (mode === 'match' && score[0] === score[1]) extra = true; else return finish(); } }
  } else if (state === 'over') { bank += dt; while (bank >= DT) { bank -= DT; sim.cars.forEach(c => { still(c.input); c.input.steer = 0; }); snap(); sim.step(); } }
  if (shows) {
    pace = dt * (re.t > re.at - 40 && re.t < re.at + 12 ? 0.45 : 1); const from = Math.floor(re.t); re.t = Math.min(re.end, re.t + pace * 60); replay.show(re.t); who = replay.cars; what = replay.ball;
    for (let i = from + 1; i <= re.t; i++) { const p = replay.hitAt(i); if (p > 1) { const d = v1.set(...what.v).normalize(); hitBall(p, what.p[0] - d.x * BR, what.p[1] - d.y * BR, what.p[2] - d.z * BR, [d.x, d.y, d.z], 0.6); } }
    if (!re.cheered && re.t >= re.at) { re.cheered = true; cheer(...what.p, re.dir > 0, 0.5); } if (re.t >= re.end && !wipe) cut(next);
    [...who, what].forEach((o, i) => { at3[i].set(...o.p); atq[i].set(...o.q); });
  } else { const a = live || state === 'over' ? bank / DT : 1; all.forEach((o, i) => { at3[i].copy(pp[i]).lerp(v1.set(...o.p), a); atq[i].copy(pq[i]).slerp(nowQ.set(...o.q), a); }); }
  sim.cars.forEach((c, i) => soft.uFlat.value[i].set(c.flat.x, c.flat.z, shows ? 0 : c.flat.deep, 0)); if (!shows) at3.forEach((p, i) => { p.y -= sag(sim, p.x, p.z) * clamp(1.6 - (p.y - (i < 2 ? RIDE : BR)) * 0.8, 0, 1); });
  cars[1].group.visible = sim.n > 1; for (let i = 0; i < sim.n; i++) { const c = who[i], g = cars[i].group; g.position.copy(at3[i]); g.quaternion.copy(atq[i]); cars[i].update(c, c.v, pace, T); if (live || shows) smoke(i, c, at3[i], pace); }
  ball.group.position.copy(B); ball.update(what, atq[2], pace, T); stepSoft(dt, T); world.tick(T); fx.update(pace, sim, B.x, B.y, B.z);
  if (live) { chase(dt, P, B); hud(); } else if (shows) film(dt); else posed(T);
  const c = who[0]; sound.drive(Math.hypot(...c.v), c.boosting ? 1 : Math.abs(sim.input.drive), c.ground > 1 ? c.slip : 0, live); if (draw) renderer.render(scene, cam);
}
const trail = [0, 0];
function smoke(i, c, P, dt) {                                   // boost puffs and tyre smoke
  trail[i] -= dt; if (trail[i] > 0 || !(c.boosting || (c.slip > 5 && c.ground > 1))) return; trail[i] = 0.011; flip = -flip; const b = c.boosting, o = flip * (b ? 0.42 : 0.85), h = b ? 0.2 : 0.9, r = b ? 3.1 : 1.2;
  fx.puff(P.x - c.f[0] * r - c.u[0] * h + c.s[0] * o, P.y - c.f[1] * r - c.u[1] * h + c.s[1] * o, P.z - c.f[2] * r - c.u[2] * h + c.s[2] * o, 1, 0.8, b ? 0.12 : 0.22, b ? '#fff0b8' : '#ffffff', 0.4, 0.4);
}
// The replay camera: beside the goal looking out, or high on the far side looking in.
function film(dt) {
  const g = re.dir; if (re.shot) cam.position.set(g * (L - 9), 3.4, re.side * 14); else cam.position.set(g * (L - 27), 8.5, re.side * 19); v2.copy(B); v2.y = Math.max(1.5, v2.y * 0.8 + 0.6);
  if (!re.look) { re.look = v2.clone(); re.fov = 40; } re.look.lerp(v2, 1 - Math.exp(-9 * dt)); const d = cam.position.distanceTo(B); re.fov += (clamp(2 * Math.atan(8.5 / d) * 57.3, 26, 62) - re.fov) * (1 - Math.exp(-4 * dt));
  cam.up.set(0, 1, 0); cam.fov = re.fov * (cam.aspect < 1.3 ? 1.2 : 1); cam.lookAt(re.look); cam.updateProjectionMatrix();
}
const pr = new THREE.Vector3();
function hud() {
  const p = sim.power, c = sim.car; off('arc', 100 - c.tank / tune.tank * 100); off('parc', 100 - p.charge * 100); const s = Math.max(0, Math.ceil(clock)); text('clock', extra ? 'Next goal wins' : (s / 60 | 0) + ':' + String(s % 60).padStart(2, '0')); if (shown.kind !== p.kind) { shown.kind = p.kind; $('icon').innerHTML = icons[p.kind]; text('pname', names[p.kind]); } $('pow').classList.toggle('teach', p.charge >= 1 && !((seen[p.kind] || 0) > 1)); $('pow').classList.toggle('ready', p.charge >= 1);
  pr.copy(B).applyMatrix4(cam.matrixWorldInverse); const front = pr.z < 0; pr.applyMatrix4(cam.projectionMatrix); let x = pr.x, y = pr.y; const out = !front || Math.abs(x) > 1.02 || Math.abs(y) > 1.05, A = $('arrow'); A.style.opacity = out ? 1 : 0; if (out) { if (!front) { x = -x; y = -y; } const m = Math.max(Math.abs(x) / 0.9, Math.abs(y) / 0.82) || 1; x /= m; y /= m; const g = Math.atan2(x * innerWidth, y * innerHeight); A.style.transform = `translate(${(x + 1) / 2 * innerWidth - 23}px,${(1 - y) / 2 * innerHeight - 23}px) rotate(${g}rad)`; }
}
// ------------------------------------------------------------------ tuning panel
const knobs = [['driveSpeed', 'Drive speed', 12, 30], ['topSpeed', 'Boost speed', 20, 45], ['push', 'Acceleration', 8, 40], ['boostPush', 'Boost power', 5, 30], ['turnSlow', 'Turning, slow', 0.1, 0.4], ['turnFast', 'Turning, fast', 0.02, 0.12], ['grip', 'Grip', 4, 40], ['driftGrip', 'Drift grip', 1, 12], ['gravity', 'Gravity', 6, 22], ['jump', 'Jump', 2, 9], ['airTurn', 'Air turning', 2, 9], ['ballGravity', 'Ball weight', 4, 20], ['ballBounce', 'Ball bounce', 0.3, 0.9], ['hitPush', 'Hit power', 0, 1.5], ['powerTime', 'Seconds per power', 2, 30]];
function showTune() { const t = $('tune'); t.hidden = !t.hidden; if (t.hidden) return; t.replaceChildren(...knobs.map(([k, n, a, b]) => { const l = document.createElement('label'); l.innerHTML = `<span>${n}</span><output>${+tune[k].toFixed(3)}</output><input type="range" min="${a}" max="${b}" step="${(b - a) / 100}" value="${tune[k]}">`; const i = l.lastChild; i.oninput = () => { tune[k] = +i.value; l.children[1].textContent = +tune[k].toFixed(3); save(); }; i.onchange = () => i.blur(); return l; })); const r = document.createElement('button'); r.textContent = 'Put back'; r.onclick = () => { Object.assign(tune, first); save(); t.hidden = true; showTune(); r.blur(); }; t.append(r); }
const save = () => localStorage.setItem('boing.tune', JSON.stringify(Object.fromEntries(knobs.map(([k]) => [k, tune[k]]).filter(([k, v]) => v !== first[k]))));

await setWorld(key); fit(); title(); renderer.compile(scene, cam); $('load').style.cssText = 'opacity:0;pointer-events:none'; setTimeout(() => $('load').remove(), 450);
window.boing = { sim, start, title, setWorld, tick, cost, renderer, cam, scene, get state() { return state; }, get score() { return score; }, get mode() { return mode; }, replay, rival, set clock(v) { clock = v; }, get ratio() { return ratio; }, soft, setAuto: v => { auto = v; } };
if (auto) start(q.get('mode') || 'match'); requestAnimationFrame(t => { last = t; frame(t); });
