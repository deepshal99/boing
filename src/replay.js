// Remembers the last seven seconds, 60 times a second, so a goal can be shown again.
const N = 420, S = 50, CAR = 19;
const state = () => ({ p: [0, 0, 0], q: [0, 0, 0, 1], v: [0, 0, 0], f: [1, 0, 0], u: [0, 1, 0], s: [0, 0, 1], steer: 0, boosting: false, ground: 4, bubble: 0, sling: 0, slip: 0, wheel: [1, 1, 1, 1], float: 0 });
export function makeReplay(sim) {
  const buf = new Float32Array(N * S), cars = [state(), state()], ball = state(); let n = 0, first = 0, half = false, hit = 0;
  const mix = (o, a, b, k, out, len) => { for (let i = 0; i < len; i++) out[i] = buf[a + o + i] + (buf[b + o + i] - buf[a + o + i]) * k; };
  const turn = (o, a, b, k, out) => { let d = 0, m = 0; for (let i = 0; i < 4; i++) d += buf[a + o + i] * buf[b + o + i]; for (let i = 0; i < 4; i++) { out[i] = buf[a + o + i] * (1 - k) + buf[b + o + i] * k * (d < 0 ? -1 : 1); m += out[i] ** 2; } m = 1 / (Math.sqrt(m) || 1); for (let i = 0; i < 4; i++) out[i] *= m; };
  return {
    cars, ball, get now() { return n; }, get first() { return Math.max(first, n - N + 2); }, clear() { first = n; },
    record(h) {
      hit = Math.max(hit, h); half = !half; if (half) return; const o = (n % N) * S; let k = o;
      for (const c of sim.cars) { buf.set(c.p, k); buf.set(c.q, k + 3); buf.set(c.v, k + 7); buf[k + 10] = c.steer; buf[k + 11] = c.boosting ? 1 : 0; buf[k + 12] = c.ground; buf[k + 13] = c.bubble; buf[k + 14] = c.sling; buf.set(c.wheel, k + 15); k += CAR; }
      const b = sim.ball; buf.set(b.p, k); buf.set(b.q, k + 3); buf.set(b.v, k + 7); buf[k + 10] = b.float; buf[o + 49] = hit; hit = 0; n++;
    },
    hitAt: i => buf[(i % N) * S + 49],
    show(t) {                                                   // fill cars and ball with the moment t
      const i = Math.floor(t), k = t - i, a = (i % N) * S, b = ((i + 1) % N) * S;
      cars.forEach((c, j) => { const o = j * CAR; mix(o, a, b, k, c.p, 3); turn(o + 3, a, b, k, c.q); mix(o + 7, a, b, k, c.v, 3); c.steer = buf[a + o + 10]; c.boosting = buf[a + o + 11] > 0; c.ground = buf[a + o + 12]; c.bubble = buf[a + o + 13]; c.sling = buf[a + o + 14]; mix(o + 15, a, b, k, c.wheel, 4);
        const [x, y, z, w] = c.q; c.f[0] = 1 - 2 * (y * y + z * z); c.f[1] = 2 * (x * y + z * w); c.f[2] = 2 * (x * z - y * w); c.u[0] = 2 * (x * y - z * w); c.u[1] = 1 - 2 * (x * x + z * z); c.u[2] = 2 * (y * z + x * w); c.s[0] = 2 * (x * z + y * w); c.s[1] = 2 * (y * z - x * w); c.s[2] = 1 - 2 * (x * x + y * y); });
      const o = 2 * CAR; mix(o, a, b, k, ball.p, 3); turn(o + 3, a, b, k, ball.q); mix(o + 7, a, b, k, ball.v, 3); ball.float = buf[a + o + 10];
    },
  };
}
