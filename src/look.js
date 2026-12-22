// Shared pieces of the look: soft inflatable surfaces that ripple, nets, and simple shape builders.
import * as THREE from 'three';
import { L, W, C, R } from './arena.js';

export const soft = { uTime: { value: 0 }, uParty: { value: 0 }, uRip: { value: [0, 1, 2, 3, 4, 5].map(() => new THREE.Vector4(0, -99, 0, 9)) }, uAmp: { value: [0, 0, 0, 0, 0, 0] }, uFlat: { value: [new THREE.Vector4(), new THREE.Vector4()] } };
let slot = 0;
export function ripple(x, y, z, amp) { soft.uRip.value[slot].set(x, y, z, 0); soft.uAmp.value[slot] = amp; slot = (slot + 1) % 6; }   // amp > 0 dents, amp < 0 rolls a wave outward
export function stepSoft(dt, now) { soft.uTime.value = now; for (const r of soft.uRip.value) r.w += dt; soft.uParty.value = Math.max(0, soft.uParty.value - dt / 3); }

// Thin plastic in daylight: light comes through it, so its shaded side keeps its colour.
const glow = s => { s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance += diffuseColor.rgb * 0.16;'); };
export function puffy(mat, breathe = 1, push = false, floor = false) {   // push: the geometry says which way each point may move
  mat.onBeforeCompile = s => {
    glow(s); Object.assign(s.uniforms, soft); const F = floor ? 1 : 0;
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
      ${push ? 'attribute vec3 push;' : ''} uniform float uTime, uParty; uniform vec4 uRip[6]; uniform float uAmp[6]; float pMove; vec3 pTilt; varying float vSag; uniform vec4 uFlat[2];
      void puff(vec3 p, vec3 n){ pMove=0.; pTilt=vec3(0.); vSag=0.;
        for(int i=0;i<6;i++){ float a=uAmp[i], t=uRip[i].w; if(a==0.||t>1.2) continue; vec3 o=p-uRip[i].xyz; float d=length(o)+.001; float h,g;
          if(a>0.){ float w=1.5+a*1.1, e=exp(-d*d/(w*w)), k=-a*exp(-t*7.)*cos(t*20.); if(k>0.) k*=.35; h=k*e; g=k*e*(-2.*d/(w*w)); }
          else { float c=24.*t, w=1.35, e=exp(-(d-c)*(d-c)/(w*w)), k=-a*max(0.,1.-c/15.); h=k*e; g=k*e*(-2.*(d-c)/(w*w)); }
          pMove+=h; pTilt+=g*o/d; }
        float b=uParty*${breathe.toFixed(1)}; pMove+=b*.22*sin(uTime*11.+p.x*.22+p.y*.35);
        if(${F}==1) for(int i=0;i<2;i++){ vec2 o=p.xz-uFlat[i].xy; float q=1.-dot(o,o)/30.; if(uFlat[i].z>.01&&q>0.){ float a=atan(o.y,o.x), w=sin(a*13.)*sin(a*5.+1.)*q*(1.-q); pMove-=uFlat[i].z*(q*q*1.15+w*.22); vSag=max(vSag,uFlat[i].z*min(1.,q*2.2)); vec2 g=o*uFlat[i].z*q*4.6/30.+vec2(-o.y,o.x)/(length(o)+.3)*cos(a*13.)*q*(1.-q)*uFlat[i].z*1.5; pTilt+=vec3(g.x,0.,g.y); } }
        pTilt-=dot(pTilt,n)*n; }`)
      .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
      puff(position, ${push ? 'push' : 'normalize(objectNormal)'}); objectNormal=normalize(objectNormal-pTilt);`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
      transformed+=${push ? 'push' : 'normalize(normal)'}*pMove;`);
    if (floor) s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vSag;').replace('#include <color_fragment>', '#include <color_fragment>\n diffuseColor.rgb *= 1. - .3 * vSag;');
  };
  mat.customProgramCacheKey = () => 'puffy' + breathe + push + floor; return mat;
}
export const col = h => new THREE.Color(h);
export const vinyl = (o = {}) => { const m = new THREE.MeshStandardMaterial({ roughness: 0.24, metalness: 0, envMapIntensity: 0.95, ...o }); m.onBeforeCompile = glow; m.customProgramCacheKey = () => 'vinyl'; return m; };

// The outline of the arena as spokes: a centre, a direction, and how far round it is. Offsets then line up.
export function spokes() {
  const a = L - C, b = W - C, out = []; let run = 0;
  const line = (x0, z0, x1, z1, dx, dz, n) => { for (let i = 0; i < n; i++) { const t = i / n; out.push({ x: x0 + (x1 - x0) * t, z: z0 + (z1 - z0) * t, dx, dz, run: run + Math.hypot(x1 - x0, z1 - z0) * t }); } run += Math.hypot(x1 - x0, z1 - z0); };
  const turn = (x, z, from) => { for (let i = 0; i < 14; i++) { const t = from + i / 14 * Math.PI / 2; out.push({ x, z, dx: Math.cos(t), dz: Math.sin(t), run: run + C * i / 14 * Math.PI / 2 }); } run += C * Math.PI / 2; };
  line(a, -b, a, b, 1, 0, 56); turn(a, b, 0); line(a, b, 0.05, b, 0, 1, 15); line(0.05, b, -0.05, b, 0, 1, 1); line(-0.05, b, -a, b, 0, 1, 15); turn(-a, b, Math.PI / 2);
  line(-a, b, -a, -b, -1, 0, 56); turn(-a, -b, Math.PI); line(-a, -b, -0.05, -b, 0, -1, 15); line(-0.05, -b, 0.05, -b, 0, -1, 1); line(0.05, -b, a, -b, 0, -1, 15); turn(a, -b, Math.PI * 1.5);
  out.total = run; return out;
}
// Pull a profile round the arena. prof: [{o: outward, y, tag}]
export function sweep(prof, colour, skip) {
  const S = spokes(), n = S.length, pos = [], cl = [], uv = [], idx = [], push = [], c = new THREE.Color(); let along = 0;
  prof.forEach((p, j) => { if (j) along += Math.hypot(p.o - prof[j - 1].o, p.y - prof[j - 1].y); for (let i = 0; i <= n; i++) { const s = S[i % n], x = s.x + s.dx * (C + p.o), z = s.z + s.dz * (C + p.o); pos.push(x, p.y, z); if (p.n) push.push(s.dx * p.n[0], p.n[1], s.dz * p.n[0]); c.set(colour(p, x, z)); cl.push(c.r, c.g, c.b); uv.push((i === n ? S.total : s.run) + 0, along); } });
  for (let j = 0; j < prof.length - 1; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i, b = a + 1, d = a + n + 1, e = d + 1, mx = (pos[a * 3] + pos[e * 3]) / 2, my = (pos[a * 3 + 1] + pos[e * 3 + 1]) / 2, mz = (pos[a * 3 + 2] + pos[e * 3 + 2]) / 2; if (skip && skip(mx, my, mz)) continue; idx.push(a, b, d, b, e, d); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(cl, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); if (push.length) g.setAttribute('push', new THREE.Float32BufferAttribute(push, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
export function curve(steps) { const p = []; for (let i = 0; i <= steps; i++) { const a = i / steps * Math.PI / 2; p.push({ o: -R * (1 - Math.sin(a)), y: R * (1 - Math.cos(a)) }); } return p; }
export function paint(w, h, draw, rx, ry) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rx) t.repeat.set(rx, ry); return t; }
export const netTexture = () => paint(64, 64, (g, w) => { g.strokeStyle = '#fff'; g.lineWidth = 6; g.strokeRect(0, 0, w, w); });
export function strip(points, width, closed) {      // a flat painted line on the floor
  const v = [], idx = [], n = points.length;
  points.forEach((p, i) => { const a = points[closed ? (i - 1 + n) % n : Math.max(0, i - 1)], b = points[closed ? (i + 1) % n : Math.min(n - 1, i + 1)], m = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, tx = (b[0] - a[0]) / m * width / 2, tz = (b[1] - a[1]) / m * width / 2; v.push(p[0] - tz, 0.035, p[1] + tx, p[0] + tz, 0.035, p[1] - tx); });
  for (let i = 0; i < (closed ? n : n - 1); i++) { const j = (i + 1) % n; idx.push(2 * i, 2 * j, 2 * i + 1, 2 * i + 1, 2 * j, 2 * j + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
export function merge(list) {                        // join coloured pieces into one mesh, so they draw together
  const pos = [], nor = [], cl = [], idx = []; let base = 0; const c = new THREE.Color(), m = new THREE.Matrix3(), v = new THREE.Vector3();
  for (const { g, at, color } of list) { const P = g.attributes.position, N = g.attributes.normal; m.getNormalMatrix(at); c.set(color); for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).applyMatrix4(at); pos.push(v.x, v.y, v.z); v.fromBufferAttribute(N, i).applyMatrix3(m).normalize(); nor.push(v.x, v.y, v.z); cl.push(c.r, c.g, c.b); } if (g.index) for (const k of g.index.array) idx.push(k + base); else for (let i = 0; i < P.count; i++) idx.push(i + base); base += P.count; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(cl, 3)); g.setIndex(idx); return g;
}
const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler();
export const at = (x, y, z, sx = 1, sy = sx, sz = sx, rx = 0, ry = 0, rz = 0) => new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(sx, sy, sz));
export function crowdOf(geo, mat, items, colours) { const m = new THREE.InstancedMesh(geo, mat, items.length), c = new THREE.Color(); items.forEach((a, i) => { m.setMatrixAt(i, a); m.setColorAt(i, c.set(colours[i % colours.length])); }); m.frustumCulled = false; return m; }
