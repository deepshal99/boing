// The arena as one formula: how far a point is from the nearest surface, positive inside.
export const L = 46, W = 30, H = 16, C = 16, R = 6;            // half length, half width, height, corner, floor curve
export const GW = 7.5, GH = 7.2, GD = 6.5, TUBE = 1.3;         // goal half width, height, depth, frame thickness
const h2 = Math.hypot, mx = Math.max, mn = Math.min, ab = Math.abs;

export function dist(x, y, z) {
  const ax = ab(x), az = ab(z);
  const qx = ax - L + C, qz = az - W + C;
  const plan = h2(mx(qx, 0), mx(qz, 0)) + mn(mx(qx, qz), 0) - C;
  const a = plan + R, b = ab(y - H / 2) - H / 2 + R;
  let d = R - (h2(mx(a, 0), mx(b, 0)) + mn(mx(a, b), 0));
  if (ax > 28 && az < 14) {
    const g = mn(GW - az, GH - y, L + GD - ax, ax - 34);         // the tunnel behind the goal mouth
    const k = 0.8, s = mx(k - ab(d - g), 0) / k;
    d = mn(y, mx(d, g) + s * s * k * 0.25);
    const rr = 2.2, o = GW + TUBE * 0.9, t = GH + TUBE * 0.9;   // the inflated frame
    const u = az - (o - rr), v = y - (t - rr);
    const f = h2(ax - L, h2(mx(u, 0), mx(v, 0)) + mn(mx(u, v), 0) - rr) - TUBE;
    d = mn(d, f);
  }
  return d;
}
export function normal(x, y, z, out) {
  const e = 0.004;
  let a = dist(x + e, y, z) - dist(x - e, y, z), b = dist(x, y + e, z) - dist(x, y - e, z), c = dist(x, y, z + e) - dist(x, y, z - e);
  const m = Math.sqrt(a * a + b * b + c * c) || 1;
  out[0] = a / m; out[1] = b / m; out[2] = c / m; return out;
}

// White lines on the floor. Boost refills while a wheel is on one.
export const LINE = 0.8, RING = 6.8, BOX_X = 29, BOX_Z = 13;
export function lineDist(x, z) {
  const ax = ab(x), az = ab(z), i = R + 0.9, qx = ax - L + C, qz = az - W + C;
  const edge = ab(h2(mx(qx, 0), mx(qz, 0)) + mn(mx(qx, qz), 0) - C + i);
  let d = mn(edge, ab(h2(x, z) - RING));
  if (az < W - i) d = mn(d, ax);
  if (az < BOX_Z) d = mn(d, ab(ax - BOX_X));
  if (ax > BOX_X && ax < L - i) d = mn(d, ab(az - BOX_Z));
  return d;
}
