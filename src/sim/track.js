// Turns a list of control points into a drivable track: a ribbon of samples one unit apart, with walls, ramps, patches,
// hazards and a racing line. Cars live in track coordinates (nearest sample + side offset), so roads may cross over each other.
import { hypot, max, min, floor, abs, sqrt, PI, clamp, lerp, smooth, wrapA, atan2, makeRng } from '../core/math.js';
export const THEMES = ['harbour', 'canyon', 'snow', 'city', 'caldera'];
const mod = (a, n) => ((a % n) + n) % n;
export function buildTrack(def) {
  // 1. closed centripetal-ish spline, resampled at a fixed step
  const K = def.pts.map(p => [def.mx ? -p[0] : p[0], def.my ? -p[1] : p[1], p[2], p[3]]), n = K.length, raw = [], sc = def.scale || 1.28;
  for (let i = 0; i < n; i++) {
    const g = k => K[mod(k, n)], p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2), seg = 40;
    for (let j = 0; j < seg; j++) { const t = j / seg, t2 = t * t, t3 = t2 * t, c = k => .5 * (2 * (p1[k] || 0) + ((p2[k] || 0) - (p0[k] || 0)) * t + (2 * (p0[k] || 0) - 5 * (p1[k] || 0) + 4 * (p2[k] || 0) - (p3[k] || 0)) * t2 + (3 * (p1[k] || 0) - (p0[k] || 0) - 3 * (p2[k] || 0) + (p3[k] || 0)) * t3); const e = smooth(0, 1, t), w = k => lerp(p1[3] ?? def.w ?? 6, p2[3] ?? def.w ?? 6, e); raw.push([c(0) * sc, c(1) * sc, lerp(p1[2] || 0, p2[2] || 0, e), w()]); }
  }
  let L = 0; const D = [0]; for (let i = 0; i < raw.length; i++) { const a = raw[i], b = raw[(i + 1) % raw.length]; L += hypot(b[0] - a[0], b[1] - a[1]); D.push(L); }
  const N = Math.round(L), ds = L / N, F = () => new Float32Array(N), x = F(), y = F(), z = F(), w = F(), nx = F(), ny = F(), tx = F(), ty = F(), hd = F(), cv = F(), rl = F(), rr = F(), base = F();
  for (let i = 0, k = 0; i < N; i++) { const d = i * ds; while (D[k + 1] < d) k++; const t = (d - D[k]) / (D[k + 1] - D[k] || 1), a = raw[k], b = raw[(k + 1) % raw.length]; x[i] = lerp(a[0], b[0], t); y[i] = lerp(a[1], b[1], t); z[i] = lerp(a[2], b[2], t); w[i] = lerp(a[3], b[3], t); }
  const blur = (A, r, it = 1) => { for (let q = 0; q < it; q++) { const B = A.slice(); for (let i = 0; i < N; i++) { let s = 0; for (let j = -r; j <= r; j++) s += B[mod(i + j, N)]; A[i] = s / (2 * r + 1); } } }; blur(x, 1, 2); blur(y, 1, 2); blur(z, 4, 2);
  for (let i = 0; i < N; i++) { const a = mod(i - 1, N), b = (i + 1) % N, dx = x[b] - x[a], dy = y[b] - y[a], l = hypot(dx, dy); tx[i] = dx / l; ty[i] = dy / l; nx[i] = -dy / l; ny[i] = dx / l; hd[i] = atan2(dy, dx); }
  for (let i = 0; i < N; i++) cv[i] = wrapA(hd[(i + 2) % N] - hd[mod(i - 2, N)]) / (4 * ds); blur(cv, 2);
  const T = { def, N, ds, L, x, y, z, w, nx, ny, tx, ty, hd, cv, rl, rr, base, kind: new Uint8Array(N), gap: new Uint8Array(N), name: def.name, theme: def.theme, seed: def.seed || 1 }; base.set(z);
  // positions along the lap are given in definitions as fractions of the lap
  const S = f => mod(Math.round(f * N), N); T.S = S;
  // 2. run-off: as asked for, less where the bend is tight or another road is near
  const ro = def.run ?? 3; for (let i = 0; i < N; i++) { rl[i] = rr[i] = ro; }
  for (const q of def.open || []) for (let i = S(q[0]), e = mod(S(q[1]) - S(q[0]), N), j = 0; j <= e; j++) { const k = (i + j) % N; rl[k] = q[2]; rr[k] = q[3]; }
  T.roofs = (def.tunnels || []).map(q => { const a = S(q[0]), len = mod(S(q[1]) - a, N); for (let j = 0; j <= len; j++) { T.kind[(a + j) % N] |= 2; rl[(a + j) % N] = rr[(a + j) % N] = .8; } return { a, len }; });
  for (const q of def.bridges || []) { const a = S(q[0]), len = mod(S(q[1]) - a, N); for (let j = 0; j <= len; j++) { const k = (a + j) % N; T.kind[k] |= 1; rl[k] = rr[k] = .5; } }
  for (let i = 0; i < N; i++) { const R = 1 / max(abs(cv[i]), 1e-4), room = max(.4, R * .86 - w[i]); if (cv[i] > 0) rl[i] = min(rl[i], room); else rr[i] = min(rr[i], room); }
  T.tight = []; for (let i = 0; i < N; i++) for (let j = i + 24; j < N; j += 1) { if (N - j + i < 24) continue; const dx = x[j] - x[i], dy = y[j] - y[i], d = hypot(dx, dy); if (d > 34 || abs(z[i] - z[j]) > 3.4) continue; const sd = (k, a, b) => a * nx[k] + b * ny[k] > 0, room = d / 2 - .9, ri = room - w[i], rj = room - w[j]; if (ri < .3 || rj < .3) T.tight.push([i, j, d]); if (sd(i, dx, dy)) rl[i] = min(rl[i], max(.3, ri)); else rr[i] = min(rr[i], max(.3, ri)); if (sd(j, -dx, -dy)) rl[j] = min(rl[j], max(.3, rj)); else rr[j] = min(rr[j], max(.3, rj)); }
  const mn = A => { const B = A.slice(); for (let i = 0; i < N; i++) { let m = 99; for (let j = -4; j <= 4; j++) m = min(m, B[mod(i + j, N)]); A[i] = m; } blur(A, 4, 2); }; mn(rl); mn(rr);
  // 3. jumps. table: up, flat, down. gap: up, nothing, down
  T.jumps = (def.jumps || []).map(q => { const a = S(q[0]), h = q[1] || 1.8, g = q[2] || 0, up = 11, dn = 15, top = g || 3; for (let j = 0; j <= up + top + dn; j++) { const k = (a + j) % N; let e = j <= up ? (j / up) ** 1.35 : j <= up + top ? 1 : 1 - smooth(0, 1, (j - up - top) / dn); if (g && j > up + top) e *= .8; z[k] += h * e; if (g && j > up && j < up + top) { T.gap[k] = 1; } } return { a, up, top, dn, h, gap: g }; });
  // 4. surface patches and moving hazards
  T.patches = (def.patches || []).map(q => ({ type: q[0], a: S(q[1]), len: Math.round(q[2]), o: q[3] || 0, hw: q[4] || 2 })); for (const p of T.patches) { const i = (p.a + (p.len >> 1)) % N; p.x = x[i] + nx[i] * p.o; p.y = y[i] + ny[i] * p.o; }
  T.haz = (def.hazards || []).map((q, i) => ({ type: q[0], s: S(q[1]), per: q[2], ph: q[3] || 0, o: q[4] || 0, id: i })); T.start = 0; T.line = raceLine(T); return T;
}
// height of the road surface at a fractional sample
export const zAt = (T, s) => { const i = floor(s), f = s - i, a = mod(i, T.N), b = (a + 1) % T.N; return T.z[a] + (T.z[b] - T.z[a]) * f; };
// nearest sample to a point, searching close to the previous one
export function locate(T, px, py, hint, r = 7) { const N = T.N; let b = hint, bd = 1e9; for (let j = -r; j <= r; j++) { const k = mod(hint + j, N), dx = px - T.x[k], dy = py - T.y[k], d = dx * dx + dy * dy; if (d < bd) { bd = d; b = k; } } return b; }
export function locateAll(T, px, py) { let b = 0, bd = 1e9; for (let k = 0; k < T.N; k++) { const dx = px - T.x[k], dy = py - T.y[k], d = dx * dx + dy * dy; if (d < bd) { bd = d; b = k; } } return b; }
// side offset and exact position along the lap for a point near sample i
export function local(T, px, py, i, o) { const dx = px - T.x[i], dy = py - T.y[i]; o.o = dx * T.nx[i] + dy * T.ny[i]; const k = 1 - o.o * T.cv[i]; o.f = clamp((dx * T.tx[i] + dy * T.ty[i]) / max(k, .3) / T.ds, -1.5, 1.5); return o; }
// racing line: a string pulled tight inside the road, then a curvature profile along it
function raceLine(T) {
  const { N, x, y, nx, ny, w } = T, o = new Float32Array(N), m = 1.7; const P = (i, q) => [x[i] + nx[i] * q, y[i] + ny[i] * q];
  for (let step of [16, 8, 4, 2]) for (let it = 0; it < 120; it++) for (let i = 0; i < N; i++) { const a = mod(i - step, N), b = (i + step) % N, A = P(a, o[a]), B = P(b, o[b]), mx = (A[0] + B[0]) / 2 - x[i], my = (A[1] + B[1]) / 2 - y[i], q = mx * nx[i] + my * ny[i], lim = max(w[i] - m, .4); o[i] += (clamp(q, -lim, lim) - o[i]) * .5; }
  for (let it = 0; it < 3; it++) { const c = o.slice(); for (let i = 0; i < N; i++) o[i] = (c[mod(i - 1, N)] + 2 * c[i] + c[(i + 1) % N]) / 4; }
  const k = new Float32Array(N); for (let i = 0; i < N; i++) { const a = P(mod(i - 5, N), o[mod(i - 5, N)]), b = P(i, o[i]), c = P((i + 5) % N, o[(i + 5) % N]), A = atan2(b[1] - a[1], b[0] - a[0]), B = atan2(c[1] - b[1], c[0] - b[0]), l = (hypot(b[0] - a[0], b[1] - a[1]) + hypot(c[0] - b[0], c[1] - b[1])) / 2; k[i] = wrapA(B - A) / l; }
  return { o, k };
}
// speed profile for a given grip, top speed and braking power
export function speedPlan(T, grip, top, brake) {
  const { N, ds } = T, v = new Float32Array(N); for (let i = 0; i < N; i++) v[i] = min(top, sqrt(grip / max(abs(T.line.k[i]), 1e-4)));
  for (const j of T.jumps) if (!j.gap) continue; else for (let q = -26; q < j.up; q++) { const k = mod(j.a + q, N); v[k] = max(v[k], 24); }
  for (let p = 0; p < 2; p++) for (let i = N - 1; i >= 0; i--) { const n = v[(i + 1) % N]; v[i] = min(v[i], sqrt(n * n + 2 * brake * ds)); } return v;
}
