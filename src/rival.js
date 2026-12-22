// The rival driver. It uses the same controls as the player, so it can never do anything the player can't.
import { L, W, GW, dist, normal } from './arena.js'; import { BR } from './sim.js'; import { tune as T } from './tune.js';
export const levels = {
  easy: { name: 'Easy', speed: 0.55, boost: 0, react: 0.5, miss: 11, jump: 0.05, wait: 8, rest: 1.8, care: 0.3 },
  normal: { name: 'Normal', speed: 0.76, boost: 0.12, react: 0.25, miss: 6, jump: 0.35, wait: 4, rest: 0.8, care: 0.6 },
  hard: { name: 'Hard', speed: 1, boost: 0.5, react: 0.05, miss: 2, jump: 0.8, wait: 1.5, rest: 0, care: 0.85 },
};
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, hyp = Math.hypot, dot = (p, q) => p[0] * q[0] + p[1] * q[1] + p[2] * q[2];
export function makeRival(s, i, level = 'normal', seed = 9) {
  let K = levels[level], r = seed; const rnd = () => (r = (r * 48271) % 2147483647) / 2147483647, dir = i ? -1 : 1, me = s.cars[i], foe = s.cars[1 - i], to = [0, 0, 0], aim = [0, 0, 0];
  let next = 0, fast = false, stuck = 0, back = 0, jump = 0, wait = 0, hold = 0, off = 0, offT = 0, attack = false, shot = false;
  // Roll the ball forward in time, bounces and all, and find the first moment the car could meet it.
  const P = [0, 0, 0], V = [0, 0, 0], N = [0, 0, 0], soon = [0, 0, 0]; let meet = 0;
  function foresee() {
    const b = s.ball, h = 1 / 40, pace = Math.max(11, hyp(...me.v) * 0.5 + 9 * K.speed + 2); for (let k = 0; k < 3; k++) { P[k] = b.p[k]; V[k] = b.v[k]; } let float = b.float; meet = 0;
    for (let t = 0; t < 3; t += h) {
      if (float > 0) { float -= h; V[1] += (4 - V[1]) * 0.05; } else V[1] -= T.ballGravity * h; for (let k = 0; k < 3; k++) P[k] += V[k] * h;
      const d = dist(P[0], P[1], P[2]) - BR; if (d < 0) { normal(P[0], P[1], P[2], N); const vn = dot(V, N); for (let k = 0; k < 3; k++) { P[k] -= N[k] * d; if (vn < 0) V[k] -= N[k] * vn * (vn < -0.9 ? 1 + T.ballBounce : 1); } V[0] *= 0.994; V[2] *= 0.994; }
      if (Math.abs(t - 0.35) < h / 2) { soon[0] = P[0]; soon[1] = P[1]; soon[2] = P[2]; }
      // the distance to drive, plus the extra needed to swing round and face the goal
      const cx = P[0] - me.p[0], cz = P[2] - me.p[2], cm = hyp(cx, cz) || 1, gx = dir * (L + 3) - P[0], gz = -P[2], gm = hyp(gx, gz) || 1, line = (cx * gx + cz * gz) / cm / gm, face = (cx * me.f[0] + cz * me.f[2]) / cm;
      meet = t; if (P[1] < 3 && cm - 3.5 + K.care * ((1 - line) * 13 + (1 - face) * 5) < pace * t) break;
    }
  }
  function look() {                                             // choose where to drive
    const p = me.p; foresee(); const bx = clamp(P[0], -L + 1, L - 1), bz = clamp(P[2], -W + 2, W - 2);
    if (s.time > offT) { offT = s.time + 1.2 + rnd(); off = (rnd() * 2 - 1) * K.miss; }
    const gx = dir * (L + 3) - bx, gz = clamp(off, -GW - 7, GW + 7) - bz, gm = hyp(gx, gz) || 1, ux = gx / gm, uz = gz / gm, cx = bx - p[0], cz = bz - p[2], cm = hyp(cx, cz) || 1, line = (cx * ux + cz * uz) / cm;
    const behind = cx * dir > (attack ? 0.5 : 3); attack = behind; to[1] = 1;
    if (behind) { shot = line > 0.965 || (shot && line > 0.9); const lead = shot ? 0 : clamp(cm * 0.62, 5, 15), side = Math.sign(cx * uz - cz * ux) || 1, wide = shot || line > 0.7 ? 0 : clamp((0.7 - line) * 9, 0, 6); to[0] = bx - ux * lead - uz * side * wide; to[2] = clamp(bz - uz * lead + ux * side * wide, -W + 4.5, W - 4.5); if (Math.abs(to[2]) > GW - 1) to[0] = clamp(to[0], -L + 4.5, L - 4.5); fast = line > 0.8 || cm > 18; }
    else { shot = false; const side = Math.sign(p[2] - bz) || 1; to[0] = clamp(bx - dir * 9, -L + 5, L - 5); to[2] = clamp(cx * dir > -10 ? bz + side * (Math.abs(bz + side * 8) > W - 5 ? -8 : 8) : bz * 0.6, -W + 6, W - 6); fast = true; }
  }
  const danger = () => { const b = s.ball; return b.v[0] * -dir > 5 && b.p[0] * -dir > 4 && Math.abs(b.p[2] + b.v[2] * (L - b.p[0] * -dir) / Math.max(5, b.v[0] * -dir)) < GW + 4; };
  function wantsPower(kind, far, a) {
    const b = s.ball, late = wait > K.wait + 14;
    if (kind === 0) return far < 9 && b.p[1] < 5 && (attack || danger());
    if (kind === 1) return far < 28 && (danger() || late);
    if (kind === 2) return danger() ? far > 8 : late || (Math.abs(a) < 0.2 && b.p[1] > 6 && far < 16);
    if (kind === 3) return danger() || late || (hyp(foe.p[0] - me.p[0], foe.p[2] - me.p[2]) < 14 && dot(me.f, [foe.p[0] - me.p[0], 0, foe.p[2] - me.p[2]]) > 7);
    if (kind === 4) return far < 7 && b.p[1] < 5 && attack;
    return attack && Math.abs(a) < 0.12 && far > 7 && far < 30 && b.p[1] < 3.5;
  }
  return {
    set(l) { K = levels[l]; }, reset() { next = stuck = back = jump = wait = hold = 0; },
    think(dt) {
      const I = me.input, p = me.p, b = s.ball; next -= dt; if (next <= 0) { next = K.react * (0.7 + rnd() * 0.6); look(); }
      for (let k = 0; k < 3; k++) aim[k] = to[k] - p[k]; const a = Math.atan2(dot(aim, me.s), dot(aim, me.f)), near = hyp(aim[0], aim[2]), sp = hyp(...me.v), far = hyp(b.p[0] - p[0], b.p[2] - p[2]);
      I.steer = clamp(a * 2.3, -1, 1); I.pitch = 0; I.aim = 0; I.drift = Math.abs(a) > 1.2 && sp > 7; I.drive = K.speed;
      // slow down when the corner is tighter than the car can turn at this speed
      const q = 1 - clamp(sp / T.topSpeed, 0, 1), can = T.turnFast + (T.turnSlow - T.turnFast) * q * q, need = Math.abs(a) > 1.57 ? 2 / Math.max(near, 2) : 2 * Math.abs(Math.sin(a)) / Math.max(near, 2), tight = Math.abs(a) > 1.57 && sp > 11 || need > can * 1.1; if (tight && me.ground > 1 && Math.abs(a) > 0.12) I.drive = sp > 9 ? -0.7 : 0.35;
      I.boost = fast && !tight && Math.abs(a) < 0.3 && me.ground > 1 && me.tank > T.tank * (1 - K.boost);
      if (attack && !tight && meet > 0.3 && I.drive > 0) { const want = (near + 1) / Math.max(0.2, meet); if (sp > want + 4) I.drive = 0; if (sp > want) I.boost = false; }    // early: wait for it
      if (s.time - me.last < K.rest) { I.drive *= 0.3; I.boost = false; }          // a breather after each touch
      stuck = sp < 1.6 && !me.sling ? stuck + dt : 0; if (stuck > 0.7) { back = 0.8; stuck = 0; } if (back > 0) { back -= dt; I.drive = -1; I.steer = -I.steer; I.boost = false; }
      jump -= dt; if (jump < -0.9 && me.ground > 1 && me.u[1] > 0.9 && attack && soon[1] > 3.2 && soon[1] < 5.6 && hyp(soon[0] - p[0] - me.v[0] * 0.35, soon[2] - p[2] - me.v[2] * 0.35) < 3) jump = rnd() < K.jump ? 0.2 : -0.3; I.jump = jump > 0;
      if (me.power.charge >= 1) wait += dt; else wait = 0; hold -= dt; if (hold <= 0 && wait > K.wait && !s.scored && wantsPower(me.power.kind, far, a)) hold = me.power.kind === 5 ? 0.75 : 0.1; I.power = hold > 0;
    } };
}
