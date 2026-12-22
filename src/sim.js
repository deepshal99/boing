// Boing's physics. No graphics in here, so it can be tested on its own. 120 steps a second.
import { tune as T } from './tune.js';
import { dist, normal, lineDist, L, W, R, C, LINE, GW } from './arena.js';

export const DT = 1 / 120, BR = 1.7;
export const FLAT = 5, BUBBLE = 2.75;                          // radius of a puncture, and of a bubble
export const HX = 2.15, HY = 0.72, HZ = 1.1, RIDE = 1.02, WHEEL = 0.7;
export const WHEELS = [[1.15, 0.79], [1.15, -0.79], [-1.07, 0.79], [-1.07, -0.79]];
const POINTS = [];
for (const x of [-1, 1]) for (const z of [-1, 1]) { POINTS.push([x * HX, -HY * 0.55, z * HZ], [x * HX * 0.8, HY, z * HZ * 0.8], [x * HX, 0, 0], [0, 0, z * HZ]); }
POINTS.push([0, HY, 0]);
const IX = 0.62, IY = 2.0, IZ = 1.75;                           // turning weight about forward, up and side
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, exp = Math.exp, hyp = Math.hypot;
const n = [0, 0, 0], a3 = [0, 0, 0];

export function makeSim(seed = 1) {
  let rnd = seed >>> 0;
  const random = () => (rnd = (rnd * 1664525 + 1013904223) >>> 0) / 4294967296;
  // Car 0 is the player and attacks +x. Car 1 is the rival and attacks -x. It only takes part when s.n is 2.
  const newCar = i => ({ i, input: { drive: 0, steer: 0, jump: false, boost: false, drift: false, power: false, pitch: 0 }, p: [0, 0, 0], v: [0, 0, 0], w: [0, 0, 0], q: [0, 0, 0, 1], f: [1, 0, 0], u: [0, 1, 0], s: [0, 0, 1], ground: 0, n: [0, 1, 0],
    tank: T.tank, boosting: false, onLine: false, air: 0, jumps: 0, hold: 0, roll: 0, rollA: [0, 0, 0], slip: 0, stuck: 0, rolled: false, wheel: [RIDE, RIDE, RIDE, RIDE], steer: 0, flop: 0, oldJump: false, oldPower: false, last: -9, touch: -9,
    bubble: 0, bubbleHits: 0, sling: 0, fast: 0, power: { kind: 0, charge: 0, bag: [] }, pad: { on: false, x: 0, z: 0, life: 0, uses: 0, wait: 0, ballWait: 0 }, wave: { on: false, x: 0, z: 0, r: 0, hit: false, hitCar: false }, flat: { on: false, x: 0, z: 0, life: 0, deep: 0 } });
  const cars = [newCar(0), newCar(1)], [me] = cars;
  const s = { time: 0, n: 1, cars, car: me, input: me.input, power: me.power, pad: me.pad, wave: me.wave, events: [], scored: 0, frozen: false,
    ball: { p: [0, BR, 0], v: [0, 0, 0], w: [0, 0, 0], q: [0, 0, 0, 1], float: 0, tied: -9, by: -1 } };
  const b = s.ball; let c = me, crash = -9;                       // c is whichever car is being worked on
  const say = (kind, x, y, z, power, extra) => { if (s.events.length < 64) s.events.push({ kind, x, y, z, power, extra, who: c.i }); };

  function nextPower() {
    const P = c.power;
    if (!P.bag.length) { P.bag = [0, 1, 2, 3, 4, 5]; for (let i = 5; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [P.bag[i], P.bag[j]] = [P.bag[j], P.bag[i]]; } }
    P.kind = P.bag.pop(); P.charge = 0;
  }
  function axes() {
    const [x, y, z, w] = c.q;
    c.f[0] = 1 - 2 * (y * y + z * z); c.f[1] = 2 * (x * y + z * w); c.f[2] = 2 * (x * z - y * w);
    c.u[0] = 2 * (x * y - z * w); c.u[1] = 1 - 2 * (x * x + z * z); c.u[2] = 2 * (y * z + x * w);
    c.s[0] = 2 * (x * z + y * w); c.s[1] = 2 * (y * z - x * w); c.s[2] = 1 - 2 * (x * x + y * y);
  }
  function spin(q, w) {
    const h = DT / 2, [x, y, z, k] = q, a = w[0] * h, d = w[1] * h, e = w[2] * h;
    q[0] = x + a * k + d * z - e * y; q[1] = y + d * k + e * x - a * z; q[2] = z + e * k + a * y - d * x; q[3] = k - a * x - d * y - e * z;
    const m = 1 / hyp(q[0], q[1], q[2], q[3]); q[0] *= m; q[1] *= m; q[2] *= m; q[3] *= m;
  }
  // turning force t, answered per axis by the car's shape
  function twist(tx, ty, tz) {
    const F = c.f, U = c.u, S = c.s, i = (tx * F[0] + ty * F[1] + tz * F[2]) / IX, j = (tx * U[0] + ty * U[1] + tz * U[2]) / IY, k = (tx * S[0] + ty * S[1] + tz * S[2]) / IZ;
    c.w[0] += F[0] * i + U[0] * j + S[0] * k; c.w[1] += F[1] * i + U[1] * j + S[1] * k; c.w[2] += F[2] * i + U[2] * j + S[2] * k;
  }
  const dot = (p, q) => p[0] * q[0] + p[1] * q[1] + p[2] * q[2];

  s.place = (x, z, yaw, y = RIDE, i = 0) => {
    c = cars[i];
    c.p[0] = x; c.p[1] = y; c.p[2] = z; c.v.fill(0); c.w.fill(0); c.q[0] = c.q[2] = 0; c.q[1] = Math.sin(yaw / 2); c.q[3] = Math.cos(yaw / 2);
    c.jumps = c.roll = c.hold = c.flop = c.air = c.stuck = c.bubble = c.sling = c.fast = 0; axes();
  };
  s.kickoff = () => {
    const side = [0, -9, 9][Math.floor(random() * 3)];
    s.place(-30, side, Math.atan2(side, 30)); s.place(30, -side, Math.atan2(-side, -30), RIDE, 1); for (const k of cars) { k.tank = T.tank; k.pad.on = k.wave.on = k.flat.on = false; }
    b.p[0] = 0; b.p[1] = 6 + random() * 5; b.p[2] = 0; b.v.fill(0); b.w.fill(0); b.float = 0; b.v[1] = random() * 5;
    if (s.n < 2 && s.time > 1) {                                  // alone, every ball after the first starts somewhere new
      b.p[0] = -14 + random() * 42; b.p[2] = (random() * 2 - 1) * 19; const a = random() * 6.283; b.v[0] = Math.cos(a) * 6; b.v[2] = Math.sin(a) * 6;
      const x = b.p[0] - 20 - random() * 6, z = clamp(b.p[2] * 0.4 + (random() * 2 - 1) * 12, -18, 18); s.place(Math.max(-36, x), z, Math.atan2(z - b.p[2], b.p[0] - Math.max(-36, x)));
    }
    b.by = -1; s.scored = 0;
  };
  s.dropBall = () => { c = me; b.p[0] = clamp(c.p[0] + c.f[0] * 12, -34, 34); b.p[1] = 5; b.p[2] = clamp(c.p[2] + c.f[2] * 12, -20, 20); b.v.fill(0); b.w.fill(0); b.float = 0; s.scored = 0; };
  s.reset = () => { s.time = 0; for (c of cars) { c.power.bag.length = 0; c.last = c.touch = -9; nextPower(); } b.tied = crash = -9; s.kickoff(); };

  // a point on the floor ahead of the car, kept clear of the walls
  function spot(ahead, room) {
    const i = R + room, qx = L - i, qz = W - i; let x = clamp(c.p[0] + c.f[0] * ahead + c.v[0] * 0.25, -qx, qx), z = clamp(c.p[2] + c.f[2] * ahead + c.v[2] * 0.25, -qz, qz);
    const ex = Math.abs(x) - L + C, ez = Math.abs(z) - W + C, m = hyp(ex, ez), lim = C - i; if (ex > 0 && ez > 0 && m > lim) { x = Math.sign(x) * (L - C + ex * lim / m); z = Math.sign(z) * (W - C + ez * lim / m); }
    return [x, z];
  }
  function usePower() {
    const P = c.power;
    if (P.charge < 1) { say('wait', 0, 0, 0, 0); return; }
    if (P.kind === 0) {
      if (c.flop) return;
      c.flop = c.ground > 1 ? 1 : 1.3; if (c.ground > 1) { c.v[0] += c.u[0] * 8; c.v[1] += c.u[1] * 8; c.v[2] += c.u[2] * 8; } c.roll = 0; say('hop', c.p[0], c.p[1], c.p[2], 1);
    } else if (P.kind === 1) {
      if (hyp(b.p[0] - c.p[0], b.p[1] - c.p[1], b.p[2] - c.p[2]) > 30 || s.scored) { say('wait', 0, 0, 0, 0); return; }
      b.float = 3.5; b.tied = s.time; b.v[0] *= 0.6; b.v[2] *= 0.6; say('balloons', b.p[0], b.p[1], b.p[2], 1);
    } else if (P.kind === 2) { const [x, z] = spot(7, 3.6); Object.assign(c.pad, { on: true, x, z, life: 8, uses: 3, wait: 0, ballWait: 0 }); say('pad', x, 0, z, 1); }
    else if (P.kind === 3) { const [x, z] = spot(10, FLAT); Object.assign(c.flat, { on: true, x, z, life: T.flatTime }); say('flat', x, 0, z, 1); }
    else if (P.kind === 4) { c.bubble = T.bubbleTime; c.bubbleHits = 2; say('bubble', c.p[0], c.p[1], c.p[2], 1); }
    else { if (c.flop) return; c.sling = DT; c.hold = c.roll = 0; say('stretch', c.p[0], c.p[1], c.p[2], 1); }
    nextPower();
  }

  function stepCar(I) {
    axes();
    const F = c.f, U = c.u, S = c.s, v = c.v, w = c.w, p = c.p;
    if (c.fast > 0) c.fast -= DT;
    if (c.sling > 0) {                                            // held back by the bands: aim, then let go
      c.sling += DT; const h = exp(-10 * DT); v[0] *= h; v[2] *= h; v[1] = v[1] * h + T.gravity * DT * (c.ground > 1 ? 0 : 1);
      if ((!I.power && c.sling > 0.4) || c.sling > 1.2) { const k = 22 + 16 * Math.min(1, c.sling / 0.9); c.sling = 0; c.fast = 0.7; for (let i = 0; i < 3; i++) v[i] = F[i] * k; say('fling', p[0], p[1], p[2], k); }
    }
    // springs
    let wheels = 0, nx = 0, ny = 0, nz = 0, line = false; const k = T.spring / 4, dm = T.damping / 4, reach = RIDE + 0.22;
    for (let i = 0; i < 4; i++) {
      const [wx, wz] = WHEELS[i], rx = F[0] * wx + S[0] * wz, ry = F[1] * wx + S[1] * wz, rz = F[2] * wx + S[2] * wz;
      const ox = p[0] + rx, oy = p[1] + ry, oz = p[2] + rz; let t = 0, d = 0;
      for (let j = 0; j < 7; j++) { d = dist(ox - U[0] * t, oy - U[1] * t, oz - U[2] * t); if (d < 0.003 || t > reach) break; t += d; }
      c.wheel[i] = Math.min(t, RIDE + 0.14);
      if (t > reach) continue;
      normal(ox - U[0] * t, oy - U[1] * t, oz - U[2] * t, n); const up = dot(n, U); if (up < 0.3) continue;
      wheels++; nx += n[0]; ny += n[1]; nz += n[2];
      const vx = v[0] + w[1] * rz - w[2] * ry, vy = v[1] + w[2] * rx - w[0] * rz, vz = v[2] + w[0] * ry - w[1] * rx, vn = vx * n[0] + vy * n[1] + vz * n[2];
      const press = RIDE + T.gravity / T.spring - t; if (press <= 0 && vn > 0) continue;
      const f = Math.max(0, k * Math.max(0, press) - dm * vn) * DT, fx = n[0] * f, fy = n[1] * f, fz = n[2] * f;
      v[0] += fx; v[1] += fy; v[2] += fz; twist(ry * fz - rz * fy, rz * fx - rx * fz, rx * fy - ry * fx);
      if (oy < 2 && Math.abs(n[1]) > 0.9 && lineDist(ox, oz) < LINE) line = true;
    }
    const was = c.ground; c.ground = wheels; c.onLine = line;
    const grounded = wheels >= 2;
    if (grounded) { const m = 1 / (hyp(nx, ny, nz) || 1); c.n[0] = nx * m; c.n[1] = ny * m; c.n[2] = nz * m; if (was < 2 && c.air > 0.25) say('land', p[0], p[1], p[2], c.air); c.air = 0; if (!c.hold) c.jumps = 0; c.roll = 0; }
    else c.air += DT;
    const N = c.n;
    // gravity, eased along walls so the car can drive them
    let g = T.gravity;
    v[1] -= g * DT;
    if (grounded) {
      const steep = 1 - Math.abs(N[1]), ease = g * T.wallLift * Math.min(1, steep * 1.5) * DT;
      v[0] += -N[1] * N[0] * ease; v[1] += (1 - N[1] * N[1]) * ease; v[2] += -N[1] * N[2] * ease;
      if (!c.hold) { v[0] -= N[0] * T.wallHold * steep * DT; v[1] -= N[1] * T.wallHold * steep * DT; v[2] -= N[2] * T.wallHold * steep * DT; }
    }
    // boost
    c.boosting = I.boost && c.tank > 0 && !s.frozen && !c.sling;
    if (c.boosting) {
      c.tank = Math.max(0, c.tank - DT); const sp = dot(v, F);
      if (sp < T.topSpeed) { const a = T.boostPush * DT; v[0] += F[0] * a; v[1] += F[1] * a; v[2] += F[2] * a; }
    } else if (!I.boost || line) c.tank = Math.min(T.tank, c.tank + (line ? T.lineRefill : T.idleRefill) * DT);
    const sp = dot(v, v); if (sp > T.topSpeed * T.topSpeed * 1.02 && c.fast <= 0) { const m = 1 - DT * 1.5; v[0] *= m; v[1] *= m; v[2] *= m; }

    c.steer += (I.steer - c.steer) * (1 - exp(-DT * 18));
    if (grounded) {
      // forward direction along the surface
      let fd = dot(F, N), fx = F[0] - N[0] * fd, fy = F[1] - N[1] * fd, fz = F[2] - N[2] * fd, m = 1 / (hyp(fx, fy, fz) || 1); fx *= m; fy *= m; fz *= m;
      const sx = fy * N[2] - fz * N[1], sy = fz * N[0] - fx * N[2], sz = fx * N[1] - fy * N[0];
      let go = v[0] * fx + v[1] * fy + v[2] * fz, side = v[0] * sx + v[1] * sy + v[2] * sz;
      const drive = c.sling ? 0 : c.boosting ? 1 : I.drive; let a = 0;
      if (drive > 0) a = go < -0.5 ? T.brake : drive * T.push * Math.max(0, 1 - go / T.driveSpeed);
      else if (drive < 0) a = go > 0.5 ? -T.brake * -drive : drive * T.reverse * Math.max(0, 1 + go / (T.driveSpeed * 0.6));
      if (!drive || (go > T.driveSpeed && !c.boosting)) a -= Math.sign(go) * Math.min(T.coast, Math.abs(go) / DT);
      if (I.drift && !I.boost) a -= Math.sign(go) * 3;
      const grip = I.drift ? T.driftGrip : T.grip, lost = side * (1 - exp(-grip * DT)), before = hyp(go, side);
      v[0] += fx * a * DT - sx * lost; v[1] += fy * a * DT - sy * lost; v[2] += fz * a * DT - sz * lost;
      const keep = (before - hyp(go, side - lost)) * T.keepSpeed * Math.sign(go || 1); v[0] += fx * keep; v[1] += fy * keep; v[2] += fz * keep;
      c.slip = Math.abs(side);
      if (p[1] < 2.2 && c.fast <= 0) for (const k of cars) if (k.flat.on && hyp(p[0] - k.flat.x, p[2] - k.flat.z) < FLAT) { const h = exp(-T.flatDrag * DT); v[0] *= h; v[2] *= h; }
      // steering turns the car about the surface it is on
      const q = clamp(Math.abs(go) / T.topSpeed, 0, 1), curve = T.turnFast + (T.turnSlow - T.turnFast) * (1 - q) * (1 - q), want = c.sling ? -c.steer * 2.4 : -c.steer * curve * go * (I.drift ? T.driftTurn : 1);
      const turn = (want - dot(w, N)) * (1 - exp(-T.turnQuick * DT)); w[0] += N[0] * turn; w[1] += N[1] * turn; w[2] += N[2] * turn;
    } else {
      c.slip = 0;
      if (c.roll > 0) {                                           // a dodge roll in progress
        c.roll -= DT; const f = c.roll > 0 ? 1 : 0.25; w[0] = c.rollA[0] * f; w[1] = c.rollA[1] * f; w[2] = c.rollA[2] * f;
      } else if (!c.flop) {
        const rl = I.drift ? I.steer : 0, yw = I.drift ? 0 : -I.steer, pt = c.rolled ? 0 : -I.pitch, e = 1 - exp(-T.airQuick * DT);
        let tx = (F[0] * rl + U[0] * yw + S[0] * pt) * T.airTurn, ty = (F[1] * rl + U[1] * yw + S[1] * pt) * T.airTurn, tz = (F[2] * rl + U[2] * yw + S[2] * pt) * T.airTurn;
        if (!rl && !pt) {                                         // hands off: swing back onto the wheels
          const d = dist(p[0], p[1], p[2]); a3[0] = 0; a3[1] = 1; a3[2] = 0; if (d < 4) { normal(p[0], p[1], p[2], a3); if (a3[1] < -0.3) { a3[0] = 0; a3[1] = 1; a3[2] = 0; } }
          let cx = U[1] * a3[2] - U[2] * a3[1], cy = U[2] * a3[0] - U[0] * a3[2], cz = U[0] * a3[1] - U[1] * a3[0]; if (dot(U, a3) < -0.95) { cx = F[0]; cy = F[1]; cz = F[2]; }
          tx += cx * T.level; ty += cy * T.level; tz += cz * T.level;
        }
        w[0] += (tx - w[0]) * e; w[1] += (ty - w[1]) * e; w[2] += (tz - w[2]) * e;
      }
    }
    if (Math.abs(I.pitch) < 0.3 || grounded) c.rolled = false;     // after a roll, let go before tipping the car again
    // jump, held jump, and a second jump that rolls if a direction is held
    const press = I.jump && !c.oldJump; c.oldJump = I.jump;
    if (press && !s.frozen && !c.sling) {
      if (c.jumps === 0 && (grounded || c.air < 0.12)) { c.jumps = 1; c.hold = T.jumpHoldTime; for (let i = 0; i < 3; i++) v[i] += U[i] * T.jump; say('jump', p[0], p[1], p[2], 1); }
      else if (c.jumps < 2 && c.air < T.secondJumpWindow && !c.flop) {
        c.jumps = 2; c.hold = 0; const ax = I.aim ?? (I.pitch || I.drive), st = I.steer;
        if (Math.abs(ax) + Math.abs(st) > 0.3) {
          const m = 1 / hyp(ax, st), h = 1 / (hyp(F[0], F[2]) || 1), fx = F[0] * h, fz = F[2] * h, ai = ax * m, si = st * m;
          v[0] += (fx * ai - fz * si) * T.rollPush; v[2] += (fz * ai + fx * si) * T.rollPush; v[1] = Math.max(v[1] * 0.4, 1.5);
          c.roll = T.rollTime; c.rolled = true; const r = T.rollSpeed; for (let i = 0; i < 3; i++) c.rollA[i] = (-S[i] * ai + F[i] * si) * r; say('roll', p[0], p[1], p[2], 1);
        } else { v[1] = Math.max(v[1], 0) + T.jump * 1.1; say('jump', p[0], p[1], p[2], 1.2); }
      }
    }
    if (c.hold > 0) { if (I.jump) { const a = T.jumpHold * DT; v[0] += U[0] * a; v[1] += U[1] * a; v[2] += U[2] * a; c.hold = Math.max(0, c.hold - DT); } else c.hold = 0; }
    // belly flop: hang for a moment, then slam
    if (c.flop > 0) {
      c.flop += DT; const e = 1 - exp(-10 * DT), cx = U[2], cz = -U[0]; w[0] += (-cx * 9 - w[0]) * e; w[2] += (-cz * 9 - w[2]) * e; w[1] *= 1 - e;
      if (c.flop > 1.32) v[1] = Math.min(v[1], -30);
      if (c.flop > 1.36 && (wheels > 0 || p[1] < RIDE + 0.1 || dist(p[0], p[1], p[2]) < 1)) { c.flop = 0; v[1] = 3.5; Object.assign(c.wave, { on: true, x: p[0], z: p[2], r: 0.5, hit: false, hitCar: false }); say('flop', p[0], 0, p[2], 1); }
      if (c.flop > 3) c.flop = 0;
    }
    for (let i = 0; i < 3; i++) p[i] += v[i] * DT;
    const wm = hyp(w[0], w[1], w[2]); if (wm > 12) { w[0] *= 12 / wm; w[1] *= 12 / wm; w[2] *= 12 / wm; }
    spin(c.q, w); axes();
    // the body against walls, floor and goal frames
    let touching = false;
    for (let i = 0; i < POINTS.length; i++) {
      const P = POINTS[i], rx = F[0] * P[0] + U[0] * P[1] + S[0] * P[2], ry = F[1] * P[0] + U[1] * P[1] + S[1] * P[2], rz = F[2] * P[0] + U[2] * P[1] + S[2] * P[2];
      const d = dist(p[0] + rx, p[1] + ry, p[2] + rz); if (d >= 0) continue; touching = true;
      normal(p[0] + rx, p[1] + ry, p[2] + rz, n); const o = Math.min(-d, 0.6); p[0] += n[0] * o; p[1] += n[1] * o; p[2] += n[2] * o;
      const vn = (v[0] + w[1] * rz - w[2] * ry) * n[0] + (v[1] + w[2] * rx - w[0] * rz) * n[1] + (v[2] + w[0] * ry - w[1] * rx) * n[2]; if (vn >= 0) continue;
      const tx = ry * n[2] - rz * n[1], ty = rz * n[0] - rx * n[2], tz = rx * n[1] - ry * n[0], j = -(1 + (vn < -2 ? T.bodyBounce : 0)) * vn / (1 + (tx * tx + ty * ty + tz * tz) / 1.4);
      v[0] += n[0] * j; v[1] += n[1] * j; v[2] += n[2] * j; twist(tx * j * 0.6, ty * j * 0.6, tz * j * 0.6); if (vn < -5) say('bump', p[0] + rx, p[1] + ry, p[2] + rz, -vn);
    }
    c.stuck = touching && !grounded ? c.stuck + DT : 0;           // lying on its side or roof: pop back up
    if (c.stuck > 0.5) { c.stuck = 0; v[1] += 4.5; const o = U[1] < 0 ? 6 : 3; w[0] += F[0] * o; w[1] += F[1] * o; w[2] += F[2] * o; }
    if (!(dist(p[0], p[1], p[2]) > -3) || !isFinite(p[0] + v[0] + w[0])) s.place(c.i ? 20 : -20, 0, c.i ? Math.PI : 0, RIDE, c.i);
  }

  function stepBall() {
    const p = b.p, v = b.v, w = b.w;
    if (b.float > 0) {
      b.float -= DT; const up = p[1] < 10 ? 4.5 : 0; v[1] += (up - v[1]) * (1 - exp(-2.2 * DT)); const m = exp(-0.35 * DT); v[0] *= m; v[2] *= m;
      if (b.float <= 0) { b.float = 0; say('pop', p[0], p[1], p[2], 1); }
    } else v[1] -= T.ballGravity * DT;
    if (p[1] < BR + 0.6) for (const k of cars) if (k.flat.on) { const dx = k.flat.x - p[0], dz = k.flat.z - p[2]; if (hyp(dx, dz) < FLAT) { const h = exp(-1.7 * DT); v[0] = (v[0] + dx * 7 * DT) * h; v[2] = (v[2] + dz * 7 * DT) * h; } }
    const air = exp(-0.035 * DT); v[0] *= air; v[1] *= air; v[2] *= air;
    const sp = hyp(v[0], v[1], v[2]); if (sp > T.ballTop) { const m = T.ballTop / sp; v[0] *= m; v[1] *= m; v[2] *= m; }
    p[0] += v[0] * DT; p[1] += v[1] * DT; p[2] += v[2] * DT;
    for (let k = 0; k < 2; k++) {
      const d = dist(p[0], p[1], p[2]) - BR; if (d >= 0.001) break;
      normal(p[0], p[1], p[2], n); p[0] -= n[0] * d; p[1] -= n[1] * d; p[2] -= n[2] * d;
      const vn = dot(v, n); if (vn >= 0) continue;
      const j = -(1 + (vn < -0.9 ? T.ballBounce : 0)) * vn; v[0] += n[0] * j; v[1] += n[1] * j; v[2] += n[2] * j;
      // grip: a sliding ball starts to roll, a spinning ball kicks off the wall
      const rx = -n[0] * BR, ry = -n[1] * BR, rz = -n[2] * BR; let sx = v[0] + w[1] * rz - w[2] * ry, sy = v[1] + w[2] * rx - w[0] * rz, sz = v[2] + w[0] * ry - w[1] * rx; const q = sx * n[0] + sy * n[1] + sz * n[2]; sx -= q * n[0]; sy -= q * n[1]; sz -= q * n[2];
      const sm = hyp(sx, sy, sz); if (sm > 1e-4) { const t = -Math.min(0.35 * j + 0.02, sm * 2 / 7) / sm; sx *= t; sy *= t; sz *= t; v[0] += sx; v[1] += sy; v[2] += sz; const e = 2.5 / (BR * BR); w[0] += (ry * sz - rz * sy) * e; w[1] += (rz * sx - rx * sz) * e; w[2] += (rx * sy - ry * sx) * e; }
      const roll = exp(-0.22 * DT); v[0] *= roll; v[2] *= roll; if (vn < -1.5) say('bounce', p[0] + rx, p[1] + ry, p[2] + rz, -vn, [n[0], n[1], n[2]]);
    }
    const wm = hyp(w[0], w[1], w[2]); if (wm > 25) { w[0] *= 25 / wm; w[1] *= 25 / wm; w[2] *= 25 / wm; }
    spin(b.q, w);
    if (!s.scored && Math.abs(p[0]) > L + BR * 0.9 && Math.abs(p[2]) < GW + 1) { s.scored = Math.sign(p[0]); b.float = 0; say('goal', p[0], p[1], p[2], hyp(v[0], v[1], v[2]), s.scored); }
    if (!(dist(p[0], p[1], p[2]) > -3) || !isFinite(p[0] + v[0] + w[0])) { p[0] = p[2] = 0; p[1] = 6; v.fill(0); w.fill(0); }
  }

  // A hit is a real collision plus a push of our own, so it goes where the player meant.
  function hit() {
    if (c.bubble > 0) {                                           // the bubble does the hitting, hard and always outward
      let x = b.p[0] - c.p[0], y = b.p[1] - c.p[1], z = b.p[2] - c.p[2]; const d = hyp(x, y, z) || 1; if (d > BUBBLE + BR) return; x /= d; y /= d; z /= d;
      const o = BUBBLE + BR - d; b.p[0] += x * o; b.p[1] += y * o; b.p[2] += z * o; const vn = (b.v[0] - c.v[0]) * x + (b.v[1] - c.v[1]) * y + (b.v[2] - c.v[2]) * z; if (vn >= 0) return;
      const k = Math.max(-1.85 * vn, T.bubblePush - vn), m = 1 / (hyp(x, y * 0.6, z) || 1); b.v[0] += x * m * k; b.v[1] += y * 0.6 * m * k + 1.5; b.v[2] += z * m * k;
      if (b.float > 0) { b.float = 0; say('pop', b.p[0], b.p[1], b.p[2], 1); } b.by = c.i; c.last = s.time; say('boingOff', b.p[0] - x * BR, b.p[1] - y * BR, b.p[2] - z * BR, k, [x, y, z]);
      if (--c.bubbleHits <= 0) { c.bubble = 0; say('bubblePop', c.p[0], c.p[1], c.p[2], 1); } return;
    }
    const F = c.f, U = c.u, S = c.s, dx = b.p[0] - c.p[0], dy = b.p[1] - c.p[1], dz = b.p[2] - c.p[2];
    const lx = dx * F[0] + dy * F[1] + dz * F[2], ly = dx * U[0] + dy * U[1] + dz * U[2], lz = dx * S[0] + dy * S[1] + dz * S[2];
    const qx = clamp(lx, -HX, HX), qy = clamp(ly, -HY, HY), qz = clamp(lz, -HZ, HZ); let ex = lx - qx, ey = ly - qy, ez = lz - qz, d = hyp(ex, ey, ez); if (d > BR) return;
    if (d < 1e-4) { ex = lx; ey = ly + 0.1; ez = lz; d = hyp(ex, ey, ez); }
    const deep = BR - Math.min(d, BR); ex /= d; ey /= d; ez /= d;
    const nx = F[0] * ex + U[0] * ey + S[0] * ez, ny = F[1] * ex + U[1] * ey + S[1] * ez, nz = F[2] * ex + U[2] * ey + S[2] * ez;
    b.p[0] += nx * deep; b.p[1] += ny * deep; b.p[2] += nz * deep;
    const rx = F[0] * qx + U[0] * qy + S[0] * qz, ry = F[1] * qx + U[1] * qy + S[1] * qz, rz = F[2] * qx + U[2] * qy + S[2] * qz, w = c.w;
    const vx = b.v[0] - c.v[0] - (w[1] * rz - w[2] * ry), vy = b.v[1] - c.v[1] - (w[2] * rx - w[0] * rz), vz = b.v[2] - c.v[2] - (w[0] * ry - w[1] * rx), vn = vx * nx + vy * ny + vz * nz;
    const hard = -vn;
    if (b.float > 0 && s.time - b.tied > 0.25) { b.float = 0; say('pop', b.p[0], b.p[1], b.p[2], 1); }
    if (vn < 0) {
      const M = T.ballMass, j = -(1 + T.hitBounce) * vn / (1 / M + 1); b.v[0] += nx * j / M; b.v[1] += ny * j / M; b.v[2] += nz * j / M; c.v[0] -= nx * j; c.v[1] -= ny * j; c.v[2] -= nz * j;
      b.by = c.i;
      if (s.time - c.last > 0.1 && hard > 1) {
        let m = 1 / (hyp(dx, dz) || 1), hx = dx * m, hz = dz * m; const h = 1 / (hyp(F[0], F[2]) || 1), fx = F[0] * h, fz = F[2] * h;
        if (hx * fx + hz * fz > 0.3) { const cr = hx * fz - hz * fx, t = clamp(Math.asin(clamp(cr, -1, 1)), -T.hitAim, T.hitAim), co = Math.cos(t), si = Math.sin(t), a = hx * co - hz * si; hz = hx * si + hz * co; hx = a; }
        const flat = hyp(dx, dz), up = dy * T.hitFlat; m = 1 / hyp(flat, up); const k = hard * T.hitPush; b.v[0] += hx * flat * m * k; b.v[1] += up * m * k; b.v[2] += hz * flat * m * k;
        c.last = s.time; say('hit', b.p[0] - nx * BR, b.p[1] - ny * BR, b.p[2] - nz * BR, hard, [nx, ny, nz]);
        if (s.time - c.touch > 1) { c.touch = s.time; c.power.charge = Math.min(1, c.power.charge + 1 / T.powerTime); }
      }
    }
  }

  function stepPowers() {
    const P = c.power, D = c.pad, V = c.wave, A = c.flat;
    if (P.charge < 1) { P.charge = Math.min(1, P.charge + DT / T.powerTime); if (P.charge >= 1) say('ready', 0, 0, 0, 1); }
    if (c.bubble > 0) { c.bubble -= DT; if (c.bubble <= 0) { c.bubble = 0; say('bubblePop', c.p[0], c.p[1], c.p[2], 1); } }
    if (A.on) { A.life -= DT; if (A.life <= 0) { A.on = false; say('flatEnd', A.x, 0, A.z, 1); } }
    A.deep += ((A.on ? 1 : 0) - A.deep) * (1 - exp(-7 * DT));
    if (D.on) {
      D.life -= DT; D.wait -= DT; D.ballWait -= DT; const r = 3.7;
      if (D.ballWait <= 0 && b.p[1] < BR + 0.75 && hyp(b.p[0] - D.x, b.p[2] - D.z) < r && b.v[1] < 4) { b.v[1] = T.padUp * 1.05; b.p[1] = BR + 0.75; D.ballWait = 0.4; D.uses--; say('spring', D.x, 0.7, D.z, 1); }
      for (let i = 0; i < s.n; i++) { const k = cars[i]; if (D.wait <= 0 && k.p[1] < RIDE + 0.8 && hyp(k.p[0] - D.x, k.p[2] - D.z) < r && k.v[1] < 5) { k.v[1] = T.padUp; k.p[1] = Math.max(k.p[1], RIDE + 0.3); k.jumps = 1; k.air = 0.13; k.hold = k.flop = k.sling = 0; D.wait = 0.5; D.uses--; say('spring', D.x, 0.7, D.z, 1); } }
      if (D.life <= 0 || D.uses <= 0) { D.on = false; say('padEnd', D.x, 0, D.z, 1); }
    }
    if (V.on) {
      V.r += 24 * DT; let dx = b.p[0] - V.x, dz = b.p[2] - V.z, d = hyp(dx, dz);
      if (!V.hit && d < V.r + BR * 0.6 && b.p[1] < 5.5) { V.hit = true; const q = 1 - Math.min(1, d / T.flopReach), k = 6 + 9 * q, m = 1 / (d || 1); b.v[0] += dx * m * k; b.v[2] += dz * m * k; b.v[1] = Math.max(b.v[1], 0) + 7 + 5 * q; b.float = 0; b.by = c.i; say('waveHit', b.p[0], b.p[1], b.p[2], k); }
      const o = cars[1 - c.i]; if (s.n > 1 && !V.hitCar) { dx = o.p[0] - V.x; dz = o.p[2] - V.z; d = hyp(dx, dz); if (d < V.r) { V.hitCar = true; if (o.p[1] < RIDE + 0.5 && !o.bubble) { const k = 5 / (d || 1); o.v[0] += dx * k; o.v[2] += dz * k; o.v[1] += 7; o.w[0] += dz / (d || 1) * 1.6; o.w[2] -= dx / (d || 1) * 1.6; o.sling = 0; } } }
      if (V.r > T.flopReach) V.on = false;
    }
  }

  // Two cars meeting. Each is a pair of balls, nose and tail. The faster one shoves the other. Nobody blows up.
  function bump() {
    const [A, B] = cars, ra = A.bubble > 0 ? 2.2 : 1.28, rb = B.bubble > 0 ? 2.2 : 1.28; let deep = 0, nx = 0, ny = 0, nz = 0, ea = 0, eb = 0;
    if (hyp(A.p[0] - B.p[0], A.p[1] - B.p[1], A.p[2] - B.p[2]) > 8) return;
    for (const i of [1.05, -1.05]) for (const j of [1.05, -1.05]) { const x = B.p[0] + B.f[0] * j - A.p[0] - A.f[0] * i, y = B.p[1] + B.f[1] * j - A.p[1] - A.f[1] * i, z = B.p[2] + B.f[2] * j - A.p[2] - A.f[2] * i, d = hyp(x, y, z), o = ra + rb - d; if (o > deep) { const m = 1 / (d || 1); deep = o; nx = d ? x * m : 1; ny = y * m; nz = z * m; ea = i; eb = j; } }
    if (!deep) return; const h = Math.min(deep, 0.5) / 2; A.p[0] -= nx * h; A.p[1] -= ny * h; A.p[2] -= nz * h; B.p[0] += nx * h; B.p[1] += ny * h; B.p[2] += nz * h;
    const va = A.v[0] * nx + A.v[1] * ny + A.v[2] * nz, vb = B.v[0] * nx + B.v[1] * ny + B.v[2] * nz, close = va - vb; if (close <= 0) return;
    const j = close * 0.7; A.v[0] -= nx * j; A.v[1] -= ny * j; A.v[2] -= nz * j; B.v[0] += nx * j; B.v[1] += ny * j; B.v[2] += nz * j;
    if (close > 6 && s.time - crash > 0.25) {
      crash = s.time; const x = A.p[0] + A.f[0] * ea + nx * ra, y = A.p[1] + ny * ra, z = A.p[2] + A.f[2] * ea + nz * ra, hitB = va > -vb, o = hitB ? B : A, sg = hitB ? 1 : -1, e = hitB ? eb : ea; c = o;
      if (!o.bubble) { const k = close * 0.22 * sg; o.v[0] += nx * k; o.v[2] += nz * k; o.v[1] += Math.min(4.5, close * 0.17); twist(0, (o.f[2] * nx - o.f[0] * nz) * e * k * 0.7, 0); }
      for (const q of cars) { q.sling = 0; if (q.bubble > 0) { q.bubble = 0; c = q; say('bubblePop', q.p[0], q.p[1], q.p[2], 1); } } c = o; say('crash', x, y, z, close);
    }
  }

  s.step = () => {
    s.time += DT; s.events.length = 0;
    for (let i = 0; i < s.n; i++) { c = cars[i]; const I = c.input, press = I.power && !c.oldPower; c.oldPower = I.power; if (press && !s.frozen) usePower(); stepCar(I); }
    if (s.n > 1) bump(); c = me; stepBall(); for (let i = 0; i < s.n; i++) { c = cars[i]; hit(); } for (let i = 0; i < s.n; i++) { c = cars[i]; stepPowers(); }
  };
  for (c of cars) axes(); s.reset(); return s;
}

// How far the floor has sunk under a puncture. The physics floor stays flat; drawing uses this.
export function sag(s, x, z) { let y = 0; for (const k of s.cars) { const A = k.flat; if (A.deep < 0.01) continue; const q = 1 - ((x - A.x) ** 2 + (z - A.z) ** 2) / (FLAT * FLAT * 1.2); if (q > 0) y += A.deep * q * q * 1.15; } return y; }
