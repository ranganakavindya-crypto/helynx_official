// Buildings. The fronts are textures made from modelled windows, balconies and shops, so they stay clean at every distance.
import { BufferGeometry, BufferAttribute, DataArrayTexture, DataTexture, RGBAFormat, LinearFilter, LinearMipmapLinearFilter, RepeatWrapping, SRGBColorSpace, NoColorSpace, MeshLambertMaterial, Mesh, Color } from 'three';
import { Q, U } from './kit.js';
export const P = 1.08, FL = 1.17; // one window wide, one floor high
export const K = { punch: 0, ribbon: 1, curtain: 2, balcony: 3, fins: 4, screen: 5, shops: 6 };

/* one small cloud texture is used for the sky and for what the glass reflects */
export const noise = (() => {
  const N = 256, d = new Uint8Array(N * N * 4), oct = (cells, seed) => { let s = seed; const r = () => (s = (s * 16807) % 2147483647) / 2147483647, g = Float32Array.from({ length: cells * cells }, r); return (x, y) => { const u = (x / N) * cells, v = (y / N) * cells, i = Math.floor(u), j = Math.floor(v); let f = u - i, h = v - j; f = f * f * (3 - 2 * f); h = h * h * (3 - 2 * h); const a = (p, q) => g[((q + cells) % cells) * cells + ((p + cells) % cells)]; return (a(i, j) * (1 - f) + a(i + 1, j) * f) * (1 - h) + (a(i, j + 1) * (1 - f) + a(i + 1, j + 1) * f) * h; }; };
  const O = [4, 8, 16, 32, 64].map((c, i) => oct(c, 91 + i * 77)); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { let a = 0, w = 0.5; for (const o of O) { a += o(x, y) * w; w *= 0.55; } const k = (y * N + x) * 4; d[k] = a * 235; d[k + 1] = O[2](x, y) * 255; d[k + 2] = O[4](x, y) * 255; d[k + 3] = 255; }
  const t = new DataTexture(d, N, N, RGBAFormat); t.wrapS = t.wrapT = RepeatWrapping; t.magFilter = LinearFilter; t.minFilter = LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
})();
export const picture = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
// strips of square pictures, one under the other, become layers. alpha comes from a second strip
const layers = (img, mask, ch, size, count, srgb) => {
  const c = document.createElement('canvas'); c.width = size; c.height = size; const x = c.getContext('2d', { willReadFrequently: true }), out = new Uint8Array(size * size * 4 * count);
  for (let k = 0; k < count; k++) { const s = img.width, m = mask.width; x.drawImage(img, 0, k * s, s, s, 0, 0, size, size); const a = x.getImageData(0, 0, size, size).data; x.drawImage(mask, 0, k * m, m, m, 0, 0, size, size); const b = x.getImageData(0, 0, size, size).data; const o = k * size * size * 4; for (let y = 0; y < size; y++) for (let i = 0; i < size; i++) { const q = ((size - 1 - y) * size + i) * 4, t = o + (y * size + i) * 4; out[t] = a[q]; out[t + 1] = a[q + 1]; out[t + 2] = a[q + 2]; out[t + 3] = b[q + ch]; } }
  const t = new DataArrayTexture(out, size, size, count); t.format = RGBAFormat; t.colorSpace = srgb ? SRGBColorSpace : NoColorSpace; t.wrapS = t.wrapT = RepeatWrapping; t.magFilter = LinearFilter; t.minFilter = LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = [1, 4, 8][Q.tier]; t.needsUpdate = true; return t;
};
const fu = { fa: { value: null }, fb: { value: null } };
export async function loadFronts(TEX) { const [a, b, m] = await Promise.all([picture(TEX.day), picture(TEX.lit), picture(TEX.mask)]), size = Q.tier === 2 ? 1024 : 512; fu.fa.value = layers(a, m, 0, a.width < size ? a.width : size, 7, true); await new Promise(r => setTimeout(r)); fu.fb.value = layers(b, m, 1, 512, 7, true); }

export const front = new MeshLambertMaterial({ vertexColors: true });
front.onBeforeCompile = s => {
  Object.assign(s.uniforms, fu, { uN: U.night, uHor: U.hor, uTop: U.top, uSun: U.sun, uDir: U.dir, uNz: { value: noise }, uT: U.t });
  s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aU; varying vec4 vU; flat varying float sd; varying vec3 wP,wN;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvU=aU; sd=aU.w; wP=(modelMatrix*vec4(position,1.)).xyz; wN=normalize(mat3(modelMatrix)*normal);');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      precision highp sampler2DArray; uniform sampler2DArray fa,fb; uniform sampler2D uNz; uniform float uN,uT; uniform vec3 uHor,uTop,uSun,uDir; varying vec4 vU; flat varying float sd; varying vec3 wP,wN; float hs(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*4758.5);}`)
    .replace('#include <color_fragment>', `float on=step(-.5,vU.z), ly=max(floor(vU.z+.5),0.); vec4 A=texture(fa,vec3(vU.xy,ly)), B=vec4(0.,0.,0.,.86); ${Q.tier ? '' : 'if(uN>.02)'} B=texture(fb,vec3(vU.xy,ly)); float gl=A.a*on; A.rgb=mix(vec3(.86),A.rgb,on);
      diffuseColor.rgb=A.rgb*mix(vColor.rgb,vec3(.98),gl)*mix(.74,1.,smoothstep(-.1,2.2,wP.y));`)
    .replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\nreflectedLight.directDiffuse*=mix(1.,mix(min(B.a*1.16,1.),.22,gl),on);')
    .replace('#include <emissivemap_fragment>', `if(gl>.02){ vec3 N=normalize(wN), V=normalize(cameraPosition-wP); vec2 cell=floor(vU.xy*vec2(4.,4.)); float r1=hs(cell+floor(sd*97.)), nv=max(0.,dot(N,V));
      vec3 Rf=reflect(-V,normalize(N+vec3(r1-.5,hs(cell+3.1)-.5,hs(cell+7.7)-.5)*.035)); float F=.24+.76*(1.-nv)*(1.-nv)*(1.-nv), up=max(0.,Rf.y);
      vec3 sk=mix(uHor,uTop,sqrt(min(1.,up*1.6))); ${Q.tier ? 'float cl=smoothstep(.40,.66,textureLod(uNz,Rf.xz/(up+.16)*.055+uT*.0012,1.).r)*smoothstep(.02,.2,up); sk=mix(sk,uHor*1.12+.06*(1.-uN),cl*.6*(1.-uN*.8));' : ''}
      float th=.07+.34*textureLod(uNz,vec2((wP.x+wP.z)*.021+Rf.z*.9+Rf.x*.7,.37),1.).g; sk=mix(mix(uHor,uTop,.5)*.42,sk,smoothstep(th-.015,th+.015,Rf.y)); ${Q.tier ? 'sk+=uSun*pow(max(0.,dot(Rf,uDir)),420.)*5.*(1.-uN);' : ''}
      float lit=step(.40,r1)*smoothstep(.30+r1*.35,.62+r1*.35,uN); vec3 warm=B.rgb*(hs(cell+floor(sd*53.)+5.)>.94?vec3(.35,1.35,.12):vec3(1.12,1.,.86));
      totalEmissiveRadiance+=gl*(sk*F*.92+warm*lit*1.45*(1.-F*.6)); } totalEmissiveRadiance+=on*(1.-gl)*B.rgb*.8*smoothstep(.4,.9,uN);`);
};

/* ---------- building shapes ---------- */
const C = new Color();
export class Shell {
  constructor() { this.p = []; this.n = []; this.u = []; this.c = []; this.i = []; }
  quad(a, b, c, d, n, uv, layer, seed, col) { const k = this.p.length / 3, q = [a, b, c, d]; C.set(col); q.forEach((v, j) => { this.p.push(...v); this.n.push(...(Array.isArray(n[0]) ? n[j] : n)); this.u.push(uv ? uv[j][0] : 0, uv ? uv[j][1] : 0, layer, seed); this.c.push(C.r, C.g, C.b); }); this.i.push(k, k + 1, k + 2, k, k + 2, k + 3); }
  ring(x, z, w, d, y0, y1, layer, seed, col, r = 0.12, vs = 4 * FL, corner) {
    const hw = w / 2, hd = d / 2, S = [[[x - hw + r, z + hd], [x + hw - r, z + hd], [0, 0, 1]], [[x + hw, z + hd - r], [x + hw, z - hd + r], [1, 0, 0]], [[x + hw - r, z - hd], [x - hw + r, z - hd], [0, 0, -1]], [[x - hw, z - hd + r], [x - hw, z + hd - r], [-1, 0, 0]]]; let o = Math.floor(seed * 4) / 4;
    S.forEach(([a, b, n], k) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u = L / (4 * P), v = (y1 - y0) / vs; this.quad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], n, [[o, 0], [o + u, 0], [o + u, v], [o, v]], layer, seed, col); o += 0.25;
      const cx = [x + hw - r, x + hw - r, x - hw + r, x - hw + r][k], cz = [z + hd - r, z - hd + r, z - hd + r, z + hd - r][k], N = 3; for (let j = 0; j < N; j++) { const t0 = Math.PI / 2 - k * Math.PI / 2 - (j / N) * Math.PI / 2, t1 = t0 - Math.PI / 2 / N, n0 = [Math.cos(t0), 0, Math.sin(t0)], n1 = [Math.cos(t1), 0, Math.sin(t1)]; this.quad([cx + n0[0] * r, y0, cz + n0[2] * r], [cx + n1[0] * r, y0, cz + n1[2] * r], [cx + n1[0] * r, y1, cz + n1[2] * r], [cx + n0[0] * r, y1, cz + n0[2] * r], [n0, n1, n1, n0], null, -1, seed, corner || col); } });
  }
  cap(x, z, w, d, y, col) { const a = w / 2, b = d / 2; this.quad([x - a, y, z + b], [x + a, y, z + b], [x + a, y, z - b], [x - a, y, z - b], [0, 1, 0], null, -1, 0, col); }
  slab(x, z, w, d, y, h, col) { this.ring(x, z, w, d, y - h / 2, y + h / 2, -1, 0, col, 0.02); this.cap(x, z, w, d, y + h / 2, col); const a = w / 2, b = d / 2; this.quad([x - a, y - h / 2, z - b], [x + a, y - h / 2, z - b], [x + a, y - h / 2, z + b], [x - a, y - h / 2, z + b], [0, -1, 0], null, -1, 0, col); }
  drum(x, z, r, y0, y1, col, N = 12) { for (let j = 0; j < N; j++) { const a = -(j / N) * 6.2832, b = -((j + 1) / N) * 6.2832, n0 = [Math.cos(a), 0, Math.sin(a)], n1 = [Math.cos(b), 0, Math.sin(b)]; this.quad([x + n0[0] * r, y0, z + n0[2] * r], [x + n1[0] * r, y0, z + n1[2] * r], [x + n1[0] * r, y1, z + n1[2] * r], [x + n0[0] * r, y1, z + n0[2] * r], [n0, n1, n1, n0], null, -1, 0, col); this.quad([x, y1, z], [x + n0[0] * r, y1, z + n0[2] * r], [x + n1[0] * r, y1, z + n1[2] * r], [x, y1, z], [0, 1, 0], null, -1, 0, col); } }
  roof(x, z, w, d, y, col, rnd, detail) {
    this.cap(x, z, w - 0.3, d - 0.3, y + 0.02, '#b9bdba'); const t = 0.14, h = 0.34, a = w / 2 - t / 2, b = d / 2 - t / 2; for (const s of [-1, 1]) { this.slab(x, z + s * b, w, t, y + h / 2, h, col); this.slab(x + s * a, z, t, d - 2 * t, y + h / 2, h, col); }
    if (!detail) return; const q = (k) => (rnd() - 0.5) * (k - 1.6); this.slab(x + q(w) * 0.6, z + q(d) * 0.6, w * 0.34, d * 0.3, y + 0.55, 1.1, col); // stair house
    for (let i = 0; i < 3; i++) { const ax = x + q(w), az = z + q(d); this.slab(ax, az, 0.55, 0.42, y + 0.24, 0.42, '#d5d9d8'); this.slab(ax, az + 0.215, 0.36, 0.01, y + 0.26, 0.28, '#3b4245'); }
    if (rnd() < 0.6) { const ax = x + q(w), az = z + q(d); this.drum(ax, az, 0.34, y + 0.35, y + 1.15, '#23282a'); this.slab(ax, az, 0.7, 0.7, y + 0.18, 0.34, '#9aa09e'); }
    if (rnd() < 0.4) { const n = 3; for (let i = 0; i < n; i++) this.quad([x - w * 0.3, y + 0.2, z + 0.7 - i * 0.7], [x + w * 0.3, y + 0.2, z + 0.7 - i * 0.7], [x + w * 0.3, y + 0.5, z + 0.25 - i * 0.7], [x - w * 0.3, y + 0.5, z + 0.25 - i * 0.7], [0, 0.83, 0.55], null, -1, 0, '#16283f'); }
    if (rnd() < 0.35) { const ax = x + q(w) * 0.5, az = z + q(d) * 0.5; this.slab(ax, az, 0.05, 0.05, y + 1.5, 3, '#8d9497'); this.slab(ax, az, 0.7, 0.03, y + 2.3, 0.03, '#8d9497'); }
  }
  // floors: n above the shops
  building(x, z, w, d, n, style, col, rnd, near, shops = true) {
    const seed = rnd(), b = shops ? 2 * FL : 0, H = b + n * FL, kind = K[style]; if (shops) { this.ring(x, z, w, d, 0, b, K.shops, seed, '#eef0ee', 0.12, b); this.slab(x, z, w + 0.24, d + 0.24, b, 0.1, '#e9ecea'); }
    let top = H, tw = w, td = d; const set = n > 7 && rnd() < 0.55; if (set) { const m = b + Math.floor(n * (0.45 + rnd() * 0.25)) * FL; this.ring(x, z, w, d, b, m, kind, seed, col); this.roof(x, z, w, d, m, col, rnd, false); tw = w - 2 * P; td = d - 2 * P; this.ring(x, z, tw, td, m, H, kind, seed + 0.13, col); } else this.ring(x, z, w, d, b, H, kind, seed, col);
    if (near && (style === 'ribbon' || style === 'balcony') && !set) for (let k = 1; k < n; k++) this.slab(x, z, w + (style === 'balcony' ? 0.42 : 0.14), d + (style === 'balcony' ? 0.42 : 0.14), b + k * FL - (style === 'balcony' ? 0.02 : 0.3), 0.07, col);
    this.roof(x, z, tw, td, top, col, rnd, near || Q.tier > 0); return top;
  }
  geometry() { const g = new BufferGeometry(), F = (a, k) => new BufferAttribute(new Float32Array(a), k); g.setAttribute('position', F(this.p, 3)); g.setAttribute('normal', F(this.n, 3)); g.setAttribute('aU', F(this.u, 4)); g.setAttribute('color', F(this.c, 3)); g.setIndex(this.i); return g; }
  mesh() { const m = new Mesh(this.geometry(), front); m.castShadow = m.receiveShadow = true; m.userData.keep = 1; return m; }
}
// a single storey (or stack) with a real front, for the places along the road
export const block = (w, h, d, style, col = '#ffffff', { y = 0, seed = 0.3, vs, roof = '#c9cdca', r = 0.12 } = {}) => { const s = new Shell(); s.ring(0, 0, w, d, y - h / 2, y + h / 2, style == null ? -1 : K[style], seed, col, r, vs || 4 * FL); s.cap(0, 0, w - r, d - r, y + h / 2, roof); s.cap(0, 0, w - r * 0.3, d - r * 0.3, y + h / 2 - 0.001, roof); return s.mesh(); };
