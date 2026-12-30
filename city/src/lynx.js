// The guide: the Helynx robot lynx. Machined dark metal plates, rings of green light in every joint, pistons, claws and a short tail with a black tip.
import { SkinnedMesh, Skeleton, Bone, BufferAttribute, BufferGeometry, MeshLambertMaterial, ShaderMaterial, Mesh, ConeGeometry, Group, Vector3, Matrix4, Sphere, DoubleSide, DynamicDrawUsage } from 'three';
import { Q, U, lerp, clamp, smooth } from './kit.js';

export const SIZE = 2.2; // how big it stands in the city
const raw = (s, T) => { const b = atob(s), a = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return new T(a.buffer); };
// name, parent (-9 = the bone before), pivot in metres
const RIG = [['root', -1, 0, 0.55, 0.05], ['front', 0, 0, 0.56, 0], ['rear', 0, 0, 0.56, 0.08], ['neck', 1, 0, 0.57, -0.33], ['head', 3, 0, 0.694, -0.486], ['t1', 2, 0, 0.62, 0.41], ['t2', -9, 0, 0.572, 0.6], ['t3', -9, 0, 0.51, 0.77], ['t4', -9, 0, 0.478, 0.94], ['t5', -9, 0, 0.497, 1.1], ['jaw', 4, 0, 0.6756, -0.5589], ['ear', 4, 0.0731, 0.8092, -0.5274], ['ear', 4, -0.0731, 0.8092, -0.5274]];
for (const s of [1, -1]) RIG.push(['fa', 1, s * 0.07, 0.54, -0.29], ['fb', -9, s * 0.08, 0.385, -0.245], ['fc', -9, s * 0.074, 0.1, -0.292]);
for (const s of [1, -1]) RIG.push(['ha', 2, s * 0.07, 0.54, 0.3], ['hb', -9, s * 0.088, 0.375, 0.195], ['hc', -9, s * 0.078, 0.215, 0.405], ['hd', -9, s * 0.076, 0.062, 0.366]);
const other = i => (i === 11 ? 12 : i >= 13 && i < 16 ? i + 3 : i >= 19 && i < 23 ? i + 4 : i); // the same bone on the other side

// what the shiny parts reflect: sky, a bright horizon and the street, by day and by night
const ENV = `vec3 env(vec3 r,float n){ float y=r.y; vec3 d=mix(vec3(.93,.96,1.),vec3(.36,.60,.93),smoothstep(.02,.75,y)); d=mix(vec3(.30,.31,.33),d,smoothstep(-.07,.03,y)); d=mix(vec3(.62,.62,.61),d,smoothstep(-.75,-.12,y)); d+=vec3(1.,.96,.86)*pow(max(0.,dot(r,normalize(vec3(-.45,.72,.40)))),40.)*1.5;
  vec3 k=mix(vec3(.26,.32,.40),vec3(.05,.08,.15),smoothstep(0.,.6,y)); k=mix(vec3(.07,.07,.10),k,smoothstep(-.05,.03,y)); k+=vec3(1.,.78,.45)*smoothstep(0.,.10,y)*(1.-smoothstep(.12,.42,y))*.20*(.6+.4*sin(atan(r.x,r.z)*7.)); k+=vec3(.20,.42,.08)*(1.-smoothstep(-.9,-.2,y))*.10; k+=vec3(1.,.74,.42)*pow(max(0.,sin(atan(r.x,r.z)*5.+.6)),12.)*smoothstep(.04,.20,y)*(1.-smoothstep(.34,.60,y))*1.5; k+=vec3(.50,.70,1.)*smoothstep(.50,.96,y)*.34; return mix(d,k,n); }`;

export async function makeLynx(data = window.HX_LYNX) {
  // half a body is stored; the other half is its mirror
  const h = data.n, P = raw(data.p, Uint16Array), NL = raw(data.nl, Int8Array), M0 = raw(data.m, Uint8Array), I = raw(data.i, Uint32Array), S0 = raw(data.s, Uint8Array), W0 = raw(data.w, Uint8Array), n = h * 2, pos = new Float32Array(n * 3), nor = new Int8Array(n * 4), mk = new Uint8Array(n * 4), si = new Uint8Array(n * 4), sw = new Float32Array(n * 4), ix = new Uint32Array(I.length * 2);
  for (let i = 0; i < h; i++) { const j = i + h, t = W0[i * 4] + W0[i * 4 + 1] + W0[i * 4 + 2] + W0[i * 4 + 3] || 1; for (let k = 0; k < 3; k++) { const p = data.lo[k] + (P[i * 3 + k] / 65535) * (data.hi[k] - data.lo[k]), q = NL[i * 4 + k], f = k ? 1 : -1; pos[i * 3 + k] = p; pos[j * 3 + k] = p * f; nor[i * 4 + k] = q; nor[j * 4 + k] = q * f; } for (let k = 0; k < 4; k++) { mk[i * 4 + k] = mk[j * 4 + k] = M0[i * 4 + k]; si[i * 4 + k] = S0[i * 4 + k]; si[j * 4 + k] = other(S0[i * 4 + k]); sw[i * 4 + k] = sw[j * 4 + k] = W0[i * 4 + k] / t; } }
  for (let i = 0; i < I.length; i += 3) { ix[i] = I[i]; ix[i + 1] = I[i + 1]; ix[i + 2] = I[i + 2]; const o = I.length + i; ix[o] = I[i] + h; ix[o + 1] = I[i + 2] + h; ix[o + 2] = I[i + 1] + h; }
  const bones = RIG.map(([name]) => { const b = new Bone(); b.name = name; return b; }), abs = RIG.map(r => new Vector3(r[2], r[3], r[4]));
  RIG.forEach((r, i) => { const p = r[1] === -9 ? i - 1 : r[1]; if (p < 0) bones[i].position.copy(abs[i]); else { bones[p].add(bones[i]); bones[i].position.copy(abs[i]).sub(abs[p]); } });
  const root = new Group(); root.add(bones[0]); root.updateMatrixWorld(true); const skel = new Skeleton(bones), id = new Matrix4();
  const geo = new BufferGeometry(); geo.setAttribute('position', new BufferAttribute(pos, 3)); geo.setAttribute('normal', new BufferAttribute(nor, 4, true)); geo.setAttribute('mk', new BufferAttribute(mk, 4, true)); geo.setAttribute('skinIndex', new BufferAttribute(si, 4)); geo.setAttribute('skinWeight', new BufferAttribute(sw, 4)); geo.setIndex(new BufferAttribute(ix, 1)); geo.boundingSphere = new Sphere(new Vector3(0, 0.4, 0), 3);

  // mk = metal tone, light, shade between the parts, worn edge
  const fu = { uN: U.night, uT: U.t, go: { value: 0 }, open: { value: 1 } }, skin = new MeshLambertMaterial();
  skin.onBeforeCompile = s => {
    Object.assign(s.uniforms, fu);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 mk; varying vec4 vM; varying vec3 rP,vV;').replace('#include <begin_vertex>', '#include <begin_vertex>\nrP=position; vM=mk;').replace('#include <project_vertex>', '#include <project_vertex>\nvV=-mvPosition.xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nuniform float uN,uT,go,open; varying vec4 vM; varying vec3 rP,vV; ${ENV}
      float hh(vec3 p){ return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453); } float vn(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z); }`)
      .replace('#include <color_fragment>', `float grain=vn(rP*vec3(240.,30.,30.))*.45+vn(rP*20.)*.55, tone=vM.x, glow=smoothstep(.2,.5,vM.y), rough=step(.004,vM.y)*(1.-glow), ed=(vM.w-.5)*2., sh=clamp(vM.z,0.,1.);
        vec3 metal=mix(vec3(.010,.011,.013),vec3(.060,.066,.076),tone*tone*1.3)*(.80+.40*grain); metal=mix(metal,vec3(.008),rough); diffuseColor.rgb=metal*.6*mix(.25,1.,sh);`)
      .replace('#include <emissivemap_fragment>', `vec3 N0=normalize(vNormal), V0=normalize(vV); N0=normalize(N0+(vec3(vn(rP*90.),vn(rP*90.+9.),vn(rP*90.+21.))-.5)*.05);
        vec3 rw=normalize((vec4(reflect(-V0,N0),0.)*viewMatrix).xyz), nw=(vec4(N0,0.)*viewMatrix).xyz; float nv=clamp(dot(N0,V0),0.,1.), fr=pow(1.-nv,4.); vec3 ev=env(rw,uN), soft=env(normalize(mix(rw,nw,.6)),uN);
        float gloss=mix(1.,.10,rough), wear=smoothstep(.10,.7,ed), dirt=smoothstep(-.08,-.7,ed);
        vec3 tint=mix(vec3(.010,.011,.013),vec3(.150,.165,.195),tone*tone*1.7)*(.78+.44*grain);
        vec3 lit=(ev*.75+soft*.45)*(tint+fr*.30)*gloss*mix(.12,1.,sh)+vec3(1.,.97,.9)*pow(max(0.,dot(rw,normalize(vec3(-.45,.72,.40)))),38.)*(.10+tone*.85)*(1.-uN*.65)*sh*gloss+wear*(soft*.30+.02)*tone*sh+mix(vec3(.02,.025,.03),vec3(.03,.045,.05),uN)*pow(1.-nv,2.)*sh*(1.-rough*.7);
        lit*=mix(.40,1.18,smoothstep(-.55,.85,nw.y)); lit+=wear*soft*.16*sh; lit*=.86+uN*.95; lit+=vec3(.16,.24,.25)*uN*(pow(1.-nv,3.2)*.42+max(0.,nw.y)*.05)*sh*(.35+tone)*(1.-rough*.7); lit*=1.-dirt*.8; lit+=vec3(.04,.30,.03)*pow(1.-sh,1.5)*(.10+.22*uN); // the joints light the plates around them
        float beat=.88+.12*sin(uT*2.2+rP.z*7.)+go*.2; vec3 lamp=mix(vec3(.14,.95,.12),vec3(.80,1.,.70),smoothstep(.35,.98,nv))*(1.02+.5*uN)*beat; if(rP.y>.735&&rP.z<-.57) lamp=mix(vec3(.10,.92,.08),vec3(.86,1.,.80),smoothstep(.70,.99,nv))*(1.15+.4*uN)*mix(.12,1.,open);
        totalEmissiveRadiance+=mix(lit,lamp,glow); diffuseColor.rgb*=1.-glow;`);
  };
  const body = new SkinnedMesh(geo, skin); body.bind(skel, id); body.frustumCulled = false; body.castShadow = Q.tier > 0; root.add(body);

  const at = (b, o, x, y, z) => { o.position.set(x, y, z).sub(abs[b]); bones[b].add(o); return o; }, tooth = new MeshLambertMaterial({ color: 0xb9c0c6, emissive: 0x22262a });
  for (const s of [-1, 1]) { at(4, new Mesh(new ConeGeometry(0.0052, 0.026, 10), tooth), s * 0.0185, 0.6882, -0.666).rotation.set(Math.PI - 0.12, 0, 0); at(10, new Mesh(new ConeGeometry(0.004, 0.018, 8), tooth), s * 0.0149, 0.6864, -0.6534).rotation.set(-0.12, 0, 0); }

  // the light it leaves behind when it runs: a lime sweep that ends in a point, like the line in the logo
  const TN = Q.tier ? 34 : 22, tp = new Float32Array(TN * 6), tk = new Float32Array(TN * 4), tg = new BufferGeometry(), ti = []; for (let i = 0; i < TN; i++) { const f = i / (TN - 1); tk.set([f, -1, f, 1], i * 4); if (i < TN - 1) ti.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 2, i * 2 + 1, i * 2 + 3); }
  tg.setAttribute('position', new BufferAttribute(tp, 3).setUsage(DynamicDrawUsage)); tg.setAttribute('k', new BufferAttribute(tk, 2)); tg.setIndex(ti);
  const tu = { a: { value: 0 }, uN: U.night }, trail = new Mesh(tg, new ShaderMaterial({ transparent: true, depthWrite: false, side: DoubleSide, uniforms: tu, vertexShader: 'attribute vec2 k; varying vec2 u; void main(){u=k; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}', fragmentShader: `uniform float a,uN; varying vec2 u; void main(){ float e=1.-abs(u.y), s=smoothstep(0.,.35,e), c=smoothstep(.45,1.,e); vec3 l=mix(vec3(.33,.80,0.),vec3(.80,1.,.45),c*(1.-u.x)); gl_FragColor=vec4(l,a*s*pow(1.-u.x,1.4)*smoothstep(0.,.03,u.x+.02));
    #include <colorspace_fragment>
  }` })); trail.frustumCulled = false; trail.renderOrder = 4; trail.visible = false;
  const pts = Array.from({ length: TN }, () => new Vector3()), tip = new Vector3(), sd = new Vector3(); let laid = false, ta = 0, first = 4;

  const B = i => bones[i].rotation, [front, rear, neck, head, jaw, earA, earB] = [1, 2, 3, 4, 10, 11, 12].map(B), T5 = [5, 6, 7, 8, 9].map(B); const pt = new Vector3(); let ph = 0, blink = 3, lean = 0, roar = 5, gz = [0, 0], sway = 0;
  const FL = [[13, 0.25, 0.5], [16, 0.75, 0.62]], HL = [[19, 0, 0], [23, 0.5, 0.05]];
  // speed in body lengths per second, turn in radians per second, look = where the visitor points
  const tick = (dt, t, speed, moved, look, turn = 0) => {
    // moved = distance covered since the last frame, in body lengths: one full step cycle covers `stride`, so the paws hold the ground at any speed
    const v = Math.abs(speed), mv = smooth(0.0, 0.16, v), run = smooth(1.7, 4.4, v), stride = Math.max(lerp(lerp(0.46, 0.8, smooth(0.1, 1.5, v)), 1.62 + v * 0.09, run), v / 3.9); ph = (ph + clamp(moved / stride, -0.2, 0.2) + 10) % 1; lean += (clamp(turn * 0.1, -0.3, 0.3) - lean) * (1 - Math.exp(-dt * 6));
    const w = Math.PI * 2, st = lerp(0.62, 0.34, run), amp = lerp(lerp(0.32, 0.56, smooth(0.1, 1.5, v)), 0.88, run) * mv, pitch = Math.sin(w * (ph + 0.62)) * 0.13 * run, flex = Math.sin(w * (ph + 0.30)) * run, breathe = Math.sin(t * 1.9) * (1 - mv);
    const leg = off => { const p = (ph + off) % 1; if (p < st) { const k = p / st; return [lerp(1, -1, k), 0]; } const k = (p - st) / (1 - st), e = k * k * (3 - 2 * k); return [lerp(-1, 1, e), Math.sin(k * Math.PI)]; };
    B(0).set(pitch, 0, -lean * 0.8); bones[0].position.y = 0.55 + (Math.sin(w * (ph * (run > 0.5 ? 1 : 2) + 0.1)) * lerp(0.008, 0.05, run) - lerp(0, 0.045, run)) * mv + breathe * 0.0015; bones[0].position.x = Math.sin(w * ph) * 0.008 * mv * (1 - run) + Math.sin(t * 0.5) * 0.004 * (1 - mv);
    front.set(flex * 0.20, lean * 0.55, 0); rear.set(-flex * 0.27, -lean * 0.7, Math.sin(w * ph) * 0.03 * mv * (1 - run));
    for (const [b, a0, a1] of FL) { const [s, l] = leg(lerp(a0, a1, run)), a = s * amp - 0.05 * mv, e = l * lerp(0.75, 1.25, run) * mv + 0.06 * mv; B(b).x = a - flex * 0.1; B(b + 1).x = e; B(b + 2).x = -l * lerp(1.1, 1.7, run) * mv - (1 - Math.min(1, l * 3)) * (a + e + pitch + flex * 0.1) * 0.9; }
    for (const [b, a0, a1] of HL) { const [s, l] = leg(lerp(a0, a1, run)), a = s * amp * 0.95 + 0.04 * mv, k = -l * lerp(0.7, 1.15, run) * mv - 0.05 * mv, h = l * lerp(0.6, 0.95, run) * mv; B(b).x = a + flex * 0.12; B(b + 1).x = k; B(b + 2).x = h + (s < 0 && l === 0 ? s * 0.25 * amp : 0); B(b + 3).x = -l * 0.8 * mv - (1 - Math.min(1, l * 3)) * (a + k + h + pitch - flex * 0.15) * 0.9; }
    { const k = 1 - mv, S = [[13, 0.17, 0.06], [16, -0.13, 0.05], [19, -0.14, -0.04], [23, 0.15, -0.10]]; for (const [b, a, e] of S) { B(b).x += a * k; B(b + 1).x += e * k; const n = b < 19 ? 2 : 3; B(b + n).x -= (a + e) * k; } }
    // looks around while it waits, watches the pointer
    const gl = Math.sin(t * 0.37) * Math.sin(t * 0.23 + 1), g = 1 - Math.exp(-dt * 4); gz[0] += (clamp(look[0] * 0.75 + gl * 0.4, -0.95, 0.95) - gz[0]) * g; gz[1] += (look[1] * 0.3 - gz[1]) * g; const idle = 1 - mv * 0.85;
    neck.set(lerp(-0.10, -0.34, run) - flex * 0.10 - pitch * 0.4, gz[0] * 0.42 * idle + lean * 0.4, 0); head.set(lerp(0.06, 0.32, run) - pitch * 0.5 + gz[1] * idle + breathe * 0.012, gz[0] * 0.62 * idle + lean * 0.4, gl * 0.09 * idle);
    // the mouth: almost closed when calm, open when it runs, and now and then a silent roar
    if ((roar -= dt) < -1.5) roar = 7 + Math.random() * 7; const ro = roar < 0 ? smooth(0, 0.25, -roar) * smooth(1.5, 1.0, -roar) * (1 - run) : 0; jaw.x = lerp(0, -0.24, run) - ro * 0.42; head.x += ro * 0.16; neck.x += ro * 0.08;
    const tw = Math.max(0, Math.sin(t * 0.9 + 2) - 0.96) * 9; earA.set(run * 0.75 + ro * 0.45 + Math.sin(t * 23) * tw * 0.12, 0, -run * 0.12); earB.set(run * 0.75 + ro * 0.45, 0, run * 0.12);
    // the tail flows: slow waves at rest, stretched out behind when it runs
    sway += (clamp(-turn * 0.10, -0.4, 0.4) - sway) * (1 - Math.exp(-dt * 5)); const beat = w * ph, ex = [0.10, 0.02, -0.06, -0.12, -0.16];
    T5.forEach((q, i) => { const k = i / 4; q.set(lerp(ex[i] + Math.sin(t * 1.5 - i * 0.8) * (0.03 + k * 0.09), (i ? 0.02 : 0.16) + Math.sin(beat - i * 0.9) * (0.05 + k * 0.07) - pitch * (i ? 0 : 1), run), Math.sin(t * 1.15 - i * 0.75) * lerp(0.07 + k * 0.12, 0.03, run) + sway * (0.5 + k * 0.5), 0); });
    // paws never sink into the road
    root.updateMatrixWorld(true); let low = 0; for (const [b, z] of [[15, -0.06], [18, -0.06], [22, -0.08], [26, -0.08]]) for (const q of [z, 0.02]) low = Math.min(low, (pt.set(0, b < 19 ? -0.1 : -0.062, q).applyMatrix4(bones[b].matrixWorld).y - root.position.y) / SIZE); bones[0].position.y -= low;
    if ((blink -= dt) < -0.16) blink = 2 + Math.random() * 5; fu.open.value = blink < 0 ? 1 - Math.sin((-blink / 0.16) * Math.PI) * 0.96 : 1; fu.go.value += (run - fu.go.value) * (1 - Math.exp(-dt * 5));
    // the trail follows the tail tip
    ta += ((run > 0.02 ? run : 0) * 0.92 - ta) * (1 - Math.exp(-dt * (run > 0.02 ? 6 : 3.5))); tip.set(0, 0.14, 0.03).applyMatrix4(bones[6].matrixWorld); if (!laid || tip.distanceTo(pts[0]) > 14) { laid = true; pts.forEach(q => q.copy(tip)); }
    trail.visible = ta > 0.02 || first-- > 0; // shown (invisibly) at the start, so it is ready before the first run
     const GAP = 0.2; pts[0].copy(tip); for (let i = 1; i < TN; i++) { const d = pts[i].distanceTo(pts[i - 1]); if (d > GAP) pts[i].lerp(pts[i - 1], 1 - GAP / d); }
    if (trail.visible) { for (let i = 0; i < TN; i++) { const q = pts[i], f = i / (TN - 1), wd = 0.085 * Math.min(1, f * 9 + 0.12) * (1 - f) ** 0.8; sd.copy(pts[Math.max(0, i - 1)]).sub(pts[Math.min(TN - 1, i + 1)]); const l = Math.hypot(sd.x, sd.z) || 1, cx = (-sd.z / l) * wd * 0.8, cz = (sd.x / l) * wd * 0.8; tp.set([q.x - cx, q.y - wd * 0.6, q.z - cz, q.x + cx, q.y + wd * 0.6, q.z + cz], i * 6); } tg.attributes.position.needsUpdate = true; tu.a.value = ta; }
  };
  root.scale.setScalar(SIZE); return { root, trail, tick, body, bones, lighter() { /* one light mesh already */ } };
}
