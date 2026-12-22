// The three arenas. All share the same physics shape; only the look changes.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { L, W, H, C, R, GW, GH, GD, TUBE, LINE, RING, BOX_X, BOX_Z } from './arena.js';
import { puffy, vinyl, sweep, curve, spokes, strip, paint, netTexture, merge, at, crowdOf, soft } from './look.js';

export const YEL = '#ffc21a', PUR = '#8447ff', RED = '#ff5a5f', CREAM = '#fff6e6';
export const themes = {
  castle: { name: 'Castle', teams: [YEL, PUR], sky: ['#d9f2ff', '#4fb4f5'], ground: '#7fd98a', env: 'sky', sun: ['#fff0d6', 2.6, [28, 62, 34]], amb: 0.62, fill: ['#ffffff', '#fff1dc', 1.1], line: '#ffffff' },
  toybox: { name: 'Toy box', teams: ['#ef4f3a', '#2d7dd2'], sky: ['#ffe6c8', '#f7bd92'], ground: '#d99a5b', env: 'room', sun: ['#ffe8c8', 2.3, [-34, 58, 30]], amb: 0.5, fill: ['#fff3e0', '#ffe2bd', 0.7], line: '#fff6e0' },
  pool: { name: 'Pool', teams: ['#ff6b57', YEL], sky: ['#fff3e2', '#66cff3'], ground: '#f4dcb8', env: 'sky', sun: ['#fff2dc', 2.8, [30, 60, -26]], amb: 0.55, fill: ['#ffffff', '#fff1dc', 0.9], line: '#ffffff' },
};
const mouth = (x, y, z) => Math.abs(x) > L - R - 0.05 && Math.abs(z) < GW && y < GH;
const rng = s => () => (s = (s * 48271) % 2147483647) / 2147483647;

// The floor, trimmed to the arena's outline, with a tongue running into each goal.
function floorOf(nx, nz, height, tint) {
  const pos = [], uv = [], cl = [], idx = [], lim = C - R + 0.9, edge = L - C + lim;
  const patch = (x0, x1, z1, nx, nz, trim) => { const base = pos.length / 3;
    for (let i = 0; i <= nx; i++) for (let j = 0; j <= nz; j++) { let x = x0 + (x1 - x0) * i / nx, z = -z1 + 2 * z1 * j / nz;
      if (trim) { const qx = Math.abs(x) - L + C, qz = Math.abs(z) - W + C, m = Math.hypot(qx, qz); if (qx > 0 && qz > 0 && m > lim) { x = Math.sign(x) * (L - C + qx * lim / m); z = Math.sign(z) * (W - C + qz * lim / m); } }
      const ex = Math.abs(x) - L + C, ez = Math.abs(z) - W + C, near = lim - (Math.hypot(Math.max(ex, 0), Math.max(ez, 0)) + Math.min(Math.max(ex, ez), 0)); pos.push(x, height(x) * (trim ? Math.min(1, Math.max(0, near - 1) / 2.5) : 0), z); uv.push(x / 2.4, z / 2.4); if (tint) { const c = tint(x); cl.push(c.r, c.g, c.b); } }
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const a = base + i * (nz + 1) + j, b = a + nz + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); } };
  patch(-edge, edge, W - C + lim, nx, nz, true); for (const s of [-1, 1]) patch(s < 0 ? -(L + GD) : edge, s < 0 ? -edge : L + GD, GW, 24, 24);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); if (tint) g.setAttribute('color', new THREE.Float32BufferAttribute(cl, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}

export function buildWorld(key, models) {
  const T = themes[key], G = new THREE.Group(), kill = [], tick = []; const add = (g, m, o = {}) => { const x = new THREE.Mesh(g, m); Object.assign(x, o); G.add(x); return x; };
  const [ca, cb] = T.teams, side = x => x < 0 ? ca : cb;
  // sky and ground
  const sky = add(new THREE.SphereGeometry(420, 24, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: { a: { value: new THREE.Color(T.sky[0]) }, b: { value: new THREE.Color(T.sky[1]) } }, vertexShader: 'varying float h; void main(){h=normalize(position).y; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying float h; uniform vec3 a,b; void main(){gl_FragColor=vec4(mix(a,b,smoothstep(-.02,.55,h)),1.);\n#include <colorspace_fragment>\n}' })); sky.renderOrder = -1;
  const yard = new THREE.Shape(); yard.absarc(0, 0, 400, 0, Math.PI * 2); yard.holes.push(new THREE.Path(spokes().map(s => new THREE.Vector2(s.x + s.dx * (C - 1), s.z + s.dz * (C - 1)))));      // open under the floor, so a puncture has room to sink
  add(new THREE.ShapeGeometry(yard, 24).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: T.ground, roughness: 0.95 }), { receiveShadow: true }).position.y = key === 'pool' ? R + 0.15 : -0.6;
  if (key === 'pool') G.children.pop();                    // the pool has its own deck with a hole in it

  // floor
  let wallMat;
  if (key === 'castle') {
    const period = 3.4, A = new THREE.Color('#25b05f'), B = new THREE.Color('#5fdc78');
    add(floorOf(210, 72, x => -0.3 * (1 - Math.min(1, Math.pow(Math.abs(Math.sin(Math.PI * x / period)), 0.55) * 1.1)), x => Math.floor(x / period) & 1 ? A : B), puffy(vinyl({ vertexColors: true, roughness: 0.28 }), 0.4, false, true), { receiveShadow: true });
    // walls: a stack of fat air tubes
    const prof = [], base = t => { const arc = R * Math.PI / 2; if (t < arc) { const a = t / R; return [-R * (1 - Math.sin(a)), R * (1 - Math.cos(a)), -Math.sin(a), Math.cos(a)]; } return [0, R + t - arc, -1, 0]; }, tubes = 7, len = (R * Math.PI / 2 + 3.6) / tubes;
    for (let k = 0; k < tubes; k++) for (let q = 0; q <= 8; q++) { const u = q / 8, b = base((k + u) * len), dip = 0.55 * (1 - Math.sqrt(1 - Math.pow(2 * u - 1, 2) * 0.97)); prof.push({ o: b[0] - b[2] * dip, y: b[1] - b[3] * dip, tag: k, n: [b[2], b[3]] }); }
    const top = R + 3.6; for (let q = 0; q <= 10; q++) { const a = q / 10 * Math.PI; prof.push({ o: 1.1 - 1.1 * Math.cos(a), y: top + 1.1 * Math.sin(a), tag: 7, n: [-1, 0] }); } prof.push({ o: 2.2, y: -0.5, tag: 7, n: [-1, 0] });
    wallMat = puffy(vinyl({ vertexColors: true, side: THREE.DoubleSide }), 1, true); add(sweep(prof, (p, x) => p.tag % 2 ? CREAM : side(x), mouth), wallMat, { receiveShadow: true });
  } else {
    const toy = key === 'toybox';
    const tile = toy ? null : paint(256, 256, (g, w) => { g.fillStyle = '#e4fffb'; g.fillRect(0, 0, w, w); for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { g.fillStyle = (i + j) % 2 ? '#48d3dc' : '#5cdde2'; g.fillRect(i * 128 + 4, j * 128 + 4, 120, 120); } });
    add(floorOf(130, 72, () => 0), puffy(toy ? new THREE.MeshStandardMaterial({ map: paint(64, 8, (g, w, h) => { g.fillStyle = '#39b17d'; g.fillRect(0, 0, w, h); g.fillStyle = '#30a271'; g.fillRect(0, 0, w / 2, h); }, 2.4 / 15.2, 1), roughness: 0.92 }) : vinyl({ map: tile, roughness: 0.16 }), 0.2, false, true), { receiveShadow: true });
    const prof = [...curve(18), { o: 0, y: R + 0.9 }, { o: 0, y: R + 0.92 }, { o: 0, y: R + 3.2 }]; if (!toy) prof.splice(19, 3, { o: 0, y: R + 0.1 });
    const g = sweep(prof, (p, x) => toy ? (p.y > R + 0.91 ? side(x) : '#fbeccf') : '#ffffff', mouth); if (!toy) { const u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) / 2.4, u.getY(i) / 2.4); }
    add(g, puffy(vinyl({ vertexColors: true, map: tile, roughness: 0.18, side: THREE.DoubleSide }), 0.5), { receiveShadow: true });
    const lip = [], ly = toy ? R + 3.2 : R + 0.1, lr = toy ? 0.55 : 0.6; for (let q = 0; q <= 10; q++) { const a = q / 10 * Math.PI; lip.push({ o: lr - lr * Math.cos(a), y: ly + lr * Math.sin(a) }); } if (toy) lip.push({ o: lr * 2, y: -0.5 }); else lip.push({ o: 14, y: R + 0.1 }, { o: 90, y: R + 0.1 }, { o: 330, y: R + 0.1 });
    add(sweep(lip, p => toy ? '#fbeccf' : p.o > 1.5 ? '#f4dcb8' : '#fffaf0', (x, y, z) => toy && y < GH && mouth(x, y, z)), vinyl({ vertexColors: true, roughness: 0.6 }), { receiveShadow: true });
    if (!toy) add(sweep([{ o: -1.02, y: 4.05 }, { o: -0.42, y: 5.0 }].map(p => { const a = Math.acos(1 - p.y / R); return { o: -R * (1 - Math.sin(a)) - 0.03, y: p.y }; }), () => '#1f4fa3', mouth), vinyl({ vertexColors: true, side: THREE.DoubleSide }));
  }
  // painted lines
  const lineMat = puffy(new THREE.MeshStandardMaterial({ color: T.line, roughness: 0.45, emissive: '#ffffff', emissiveIntensity: 0.12 }), 0.4, false, true), S = spokes(), path = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]);
  const i = R + 0.9, lines = [strip(S.map(s => [s.x + s.dx * (C - i), s.z + s.dz * (C - i)]), LINE, true), strip(Array.from({ length: 72 }, (_, k) => [RING * Math.cos(k / 72 * Math.PI * 2), RING * Math.sin(k / 72 * Math.PI * 2)]), LINE, true), strip(path([0, -(W - i)], [0, W - i], 46), LINE)];
  for (const s of [-1, 1]) lines.push(strip([...path([s * (L - i), -BOX_Z], [s * BOX_X, -BOX_Z], 10), ...path([s * BOX_X, -BOX_Z + 0.01], [s * BOX_X, BOX_Z - 0.01], 26), ...path([s * BOX_X, BOX_Z], [s * (L - i), BOX_Z], 10)], LINE));
  for (const g of lines) add(g, lineMat, { receiveShadow: true });
  // goals
  const net = netTexture(), netMat = (rx, ry, o = 0.95) => { const t = net.clone(); t.repeat.set(rx, ry); return new THREE.MeshStandardMaterial({ map: t, alphaMap: t, transparent: true, opacity: o, side: THREE.DoubleSide, depthWrite: false, roughness: 0.8 }); };
  for (const s of [-1, 1]) {
    const w = GW + TUBE * 0.9, h = GH + TUBE * 0.9, rr = 2.2, pts = [[-w, -0.6], [-w, (h - rr) / 2], [-w, h - rr]]; for (let q = 1; q <= 6; q++) { const a = q / 6 * Math.PI / 2; pts.push([-w + rr - rr * Math.cos(a), h - rr + rr * Math.sin(a)]); } const full = [...pts, [0, h], ...pts.slice().reverse().map(p => [-p[0], p[1]])];
    add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(full.map(p => new THREE.Vector3(s * L, p[1], p[0])), false, 'catmullrom', 0.1), 72, TUBE, 18), puffy(vinyl({ color: side(s) })), { castShadow: true, receiveShadow: true });
    add(new THREE.PlaneGeometry(GW * 2, GH, 1, 1), netMat(18, 9), {}).position.set(s * (L + GD), GH / 2, 0); G.children.at(-1).rotation.y = Math.PI / 2;
    const roof = add(new THREE.PlaneGeometry(GD, GW * 2), netMat(8, 18)); roof.rotation.x = -Math.PI / 2; roof.position.set(s * (L + GD / 2), GH, 0);
    for (const z of [-1, 1]) {
      add(new THREE.PlaneGeometry(GD, GH), netMat(8, 9)).position.set(s * (L + GD / 2), GH / 2, z * GW);
      const sh = new THREE.Shape(); sh.moveTo(L - R, 0); for (const p of curve(14)) sh.lineTo(L + p.o, p.y); sh.lineTo(L, 0); const k = add(new THREE.ShapeGeometry(sh), vinyl({ color: key === 'pool' ? '#48d3dc' : key === 'toybox' ? '#fbeccf' : CREAM, side: THREE.DoubleSide })); k.position.z = z * GW; k.scale.x = s;
      const pipe = [new THREE.Vector3(s * (L - R - 0.7), -0.12, z * (GW + 0.32)), ...curve(12).map(p => new THREE.Vector3(s * (L + p.o - 0.1), p.y + 0.02, z * (GW + 0.32)))];   // piping from the post down to the floor
      add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pipe), 40, 0.42, 12), vinyl({ color: side(s) }), { castShadow: true, receiveShadow: true });
    }
  }
  // safety net above the wall, so the edge of the world is something you can see
  const nt = net.clone(); nt.repeat.set(1 / 1.1, 1 / 1.1); const y0 = key === 'castle' ? R + 4.6 : key === 'toybox' ? R + 3.7 : R + 0.6;
  add(sweep([{ o: 0.05, y: y0 }, { o: 0.05, y: H }], () => '#ffffff'), new THREE.MeshBasicMaterial({ map: nt, alphaMap: nt, transparent: true, opacity: 0.2, side: THREE.DoubleSide, depthWrite: false }));
  tick.push(t => { const p = soft.uParty.value; lineMat.emissiveIntensity = 0.12 + p * 0.4; });

  const ball = new THREE.SphereGeometry(1, 20, 14), rnd = rng(7), bob = [];
  if (key === 'castle') {
    const rim = [], tone = []; let last = -9; for (const s of S) { if (s.run - last < 5.4) continue; const x = s.x + s.dx * (C + 1.1), z = s.z + s.dz * (C + 1.1); last = s.run; if (Math.abs(x) > L - 4 && Math.abs(z) < GW + 4) continue; rim.push(at(x, R + 5.7, z, 1.75, 1.7, 1.75)); tone.push(rim.length % 2 ? CREAM : side(x)); }
    const balls = crowdOf(ball, puffy(vinyl()), rim, tone); balls.castShadow = true; G.add(balls);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {        // corner towers
      const x = sx * (L - C + (C + 5.8) * 0.7071), z = sz * (W - C + (C + 5.8) * 0.7071), list = []; for (let q = 0; q < 7; q++) list.push({ g: ball, at: at(0, 1 + q * 2.3, 0, 3.5, 1.5, 3.5), color: q % 2 ? CREAM : side(sx) });
      const hat = []; for (let q = 0; q <= 12; q++) { const f = q / 12; hat.push(new THREE.Vector2(Math.max(0.01, 4.3 * Math.pow(1 - f, 0.8) * (q ? 1 : 0.88)), 15.8 + f * 7.6 - (q ? 0 : 0.4))); } list.push({ g: new THREE.LatheGeometry(hat, 28), at: at(0, 0, 0), color: RED }, { g: ball, at: at(0, 23.7, 0, 0.8), color: CREAM });
      const t = add(merge(list), vinyl({ vertexColors: true }), { castShadow: true }); t.position.set(x, 0, z); bob.push([t, rnd() * 6]);
    }
    for (const [x, c] of [[-19, YEL], [0, CREAM], [19, PUR]]) { const p = Array.from({ length: 21 }, (_, q) => { const a = q / 20 * Math.PI; return new THREE.Vector3(x, 5 + 19 * Math.sin(a), -(W + 3.6) * Math.cos(a)); }); add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p), 60, 1.2, 14), vinyl({ color: c }), { castShadow: true }); }
    stands(G, models.seats, ['#ff7a70', '#fff1dd'], [YEL, PUR, '#ffffff', RED, '#2fb8ff', '#35c46a'], tick);
    const cl = [], cr = rng(11); for (let q = 0; q < 9; q++) { const a = q / 9 * 6.28 + 0.3, d = 230 + cr() * 60, y = 60 + cr() * 60; for (let k = 0; k < 5; k++) cl.push(at(Math.cos(a) * d + (k - 2) * 10 * -Math.sin(a), y + cr() * 4, Math.sin(a) * d + (k - 2) * 10 * Math.cos(a), 11 - Math.abs(k - 2) * 2.4, 7.5 - Math.abs(k - 2) * 1.6, 9)); }
    G.add(crowdOf(ball, new THREE.MeshStandardMaterial({ roughness: 1, emissive: '#ffffff', emissiveIntensity: 0.35 }), cl, ['#ffffff']));
  }
  if (key === 'toybox') {
    const cube = new RoundedBoxGeometry(1, 1, 1, 3, 0.09), list = [], cs = ['#ef4f3a', '#2d7dd2', '#f6c431', '#3bb273', '#f08cae', '#fbeccf'], tone = [], seen = [];
    for (const [o, gap, most] of [[7.5, 5.6, 2], [16, 6.6, 4], [27, 8, 6]]) { let last = -9; for (const s of S) { const k = (C + o) / C; if (s.run - last < gap / (Math.abs(s.dx * s.dz) > 0.01 ? k : 1)) continue; const w = 4.4 + rnd() * 1.4 + o * 0.05, X = s.x + s.dx * (C + o), Z = s.z + s.dz * (C + o); if (seen.some(b => Math.hypot(b[0] - X, b[1] - Z) < (b[2] + w) * 0.66)) continue; seen.push([X, Z, w]); last = s.run; const n = 1 + Math.floor(rnd() * most) + (o > 20 ? 1 : 0); for (let q = 0; q < n; q++) { list.push(at(s.x + s.dx * (C + o), -0.6 + w * (q + 0.5), s.z + s.dz * (C + o), w, w, w, 0, rnd() * 1.5, 0)); tone.push(cs[Math.floor(rnd() * 6)]); } } }
    const m = crowdOf(cube, vinyl({ roughness: 0.3 }), list, tone); m.castShadow = m.receiveShadow = true; G.add(m); jumpers(m, list, tick, 1.6);
  }
  if (key === 'pool') {
    const top = new THREE.ConeGeometry(4.2, 1.8, 16, 1, true).toNonIndexed(), n = top.attributes.position.count, a = new Float32Array(n * 3), parts = [[], [], []]; top.computeVertexNormals(); for (let q = 0; q < n; q++) { const v = Math.floor(q / 6 / 2) % 2 ? 0.0 : 1; a.set(v ? [1, 1, 1] : [1, 1, 1], q * 3); } top.setAttribute('color', new THREE.BufferAttribute(a, 3));
    const cs = ['#ff6b57', YEL, '#ff8fb8', '#ffffff', '#2fb8ff'], poles = [], hats = [], rings = []; let k = 0; for (const o of [8, 17]) { let last = -9; for (const s of S) { if (s.run - last < (o > 10 ? 5.5 : 7)) continue; last = s.run; const x = s.x + s.dx * (C + o + rnd() * 3), z = s.z + s.dz * (C + o + rnd() * 3); if (k++ % 3 === 2) { rings.push(at(x, R + 2.2, z, 1, 1, 1, 0.9 + rnd() * 0.5, rnd() * 6, 0)); continue; } const h = 6 + rnd() * 2.5; poles.push(at(x, R + h / 2, z, 1, h, 1)); hats.push(at(x, R + h + 0.6, z, 1, 1, 1, 0, rnd() * 3, 0.08)); } }
    const h1 = crowdOf(top, vinyl({ roughness: 0.7, side: THREE.DoubleSide, flatShading: true }), hats, cs); h1.castShadow = true; G.add(h1); jumpers(h1, hats, tick, 1.2);
    G.add(crowdOf(new THREE.CylinderGeometry(0.14, 0.14, 1, 8), vinyl(), poles, ['#ffffff'])); const fl = crowdOf(new THREE.TorusGeometry(2, 0.8, 14, 28), vinyl(), rings, cs); fl.castShadow = true; G.add(fl); jumpers(fl, rings, tick, 2);
  }
  tick.push(t => { const p = soft.uParty.value; for (const [m, o] of bob) { const w = Math.sin(t * 9 + o) * p, idle = Math.sin(t * 1.1 + o) * 0.012; m.scale.set(1 - w * 0.07, 1 + w * 0.12 + idle, 1 - w * 0.07); } });
  return { group: G, theme: T, tick: t => tick.forEach(f => f(t)), dispose() { G.traverse(o => { if (o.isMesh) { if (!o.geometry.userData.keep) o.geometry.dispose(); for (const m of [].concat(o.material)) { for (const k in m) if (m[k]?.isTexture && k !== 'envMap') m[k].dispose(); m.dispose(); } } }); } };
}
const V = new THREE.Vector3(), M = new THREE.Matrix4();
function jumpers(mesh, base, tick, high) { let on = false; tick.push(t => { const p = soft.uParty.value; if (p <= 0 && !on) return; on = p > 0; for (let i = 0; i < base.length; i++) { M.copy(base[i]); M.elements[13] += Math.abs(Math.sin(t * 7 + i * 1.7)) * high * p; mesh.setMatrixAt(i, M); } mesh.instanceMatrix.needsUpdate = true; }); }
function stands(G, seat, [cs, cw], tones, tick) {
  const rnd = rng(3), put = [], eggs = [], tone = []; const d = 10, slots = []; for (const x of [-33, -11, 11, 33]) for (const q of [-1, 1]) slots.push([x, q * (W + d), 0, q]); for (const z of [-11, 11]) for (const q of [-1, 1]) slots.push([q * (L + d), z, q, 0]);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const m = Math.hypot(1, 1); slots.push([sx * (L - C + (C + d) * 0.72), sz * (W - C + (C + d) * 0.72), sx / m, sz / m]); }
  for (const tier of [0, 1]) for (const [x, z, ox, oz] of slots) { const out = 6 + tier * 10.5, X = x + ox * out, Z = z + oz * out, Y = 1.5 + tier * 6.2, a = Math.atan2(ox, oz); put.push(at(X, Y, Z, 1, 1, 1, 0, a, 0)); for (let r = 0; r < 7; r++) for (let c = 0; c < 17; c++) if (rnd() < 0.78) { const v = -4.2 + r * 1.35, u = (c - 8) * 1.12; eggs.push(at(X + ox * v + oz * u, Y + 2.15 + r * 0.78 + rnd() * 0.2, Z + oz * v - ox * u, 0.42, 0.66, 0.42)); tone.push(tones[Math.floor(rnd() * tones.length)]); } }
  const mats = seat.materials.map(blue => new THREE.MeshStandardMaterial({ color: blue ? cs : cw, roughness: 0.6 }));
  seat.parts.forEach((g, i) => { const m = new THREE.InstancedMesh(g, mats[i], put.length); put.forEach((p, k) => m.setMatrixAt(k, p)); m.frustumCulled = false; G.add(m); });
  const mat = new THREE.MeshStandardMaterial({ roughness: 0.7 }); mat.onBeforeCompile = s => { Object.assign(s.uniforms, soft); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime,uParty;').replace('#include <begin_vertex>', '#include <begin_vertex>\nfloat ph=instanceMatrix[3].x*1.7+instanceMatrix[3].z*2.3; transformed.y+=abs(sin(uTime*8.+ph+instanceMatrix[3].x*.1))*uParty*2.6+max(0.,sin(uTime*2.2+ph))*.12;'); };
  G.add(crowdOf(new THREE.SphereGeometry(1, 8, 6), mat, eggs, tone));
}
