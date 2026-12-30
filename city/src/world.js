import { WebGLRenderer, Scene, PerspectiveCamera, Color, Fog, Mesh, SphereGeometry, ShaderMaterial, BackSide, DirectionalLight, HemisphereLight, PMREMGenerator, PlaneGeometry, InstancedMesh, BoxGeometry, IcosahedronGeometry, CylinderGeometry, MeshStandardMaterial, Object3D, Vector3, Vector2, CatmullRomCurve3, Raycaster, NeutralToneMapping, PCFShadowMap, Box3, MeshLambertMaterial, BufferGeometry, BufferAttribute, Texture, RepeatWrapping, SRGBColorSpace, MeshBasicMaterial } from 'three';
import { M, Q, U, bake, clamp, lerp, smooth, std, LIME } from './kit.js';
import { Shell, loadFronts, noise, picture, P as PW, FL } from './facade.js';
import { plant, lamps, pod } from './street.js';
import * as P from './places.js';
import { makeLynx, SIZE } from './lynx.js';
import { twoLayers } from './layers.js';
import { freePlay } from './play.game.js';
// the model and picture files may lie beside city.html or in the folder called textures: both work
const one = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => { s.remove(); no(new Error('missing ' + src)); }; document.head.append(s); }), script = n => one(n).catch(() => one('textures/' + n));

const V = (x, y, z) => new Vector3(x, y, z);
let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

const pause = () => new Promise(r => setTimeout(r, 0));

export async function createWorld(canvas, { work, people, games, reduced, small, progress }) {
  if (Q.tier < 0) throw new Error('no webgl2'); const tier = Q.tier;
  const R = new WebGLRenderer({ canvas, antialias: Q.aa, powerPreference: 'high-performance', stencil: false });
  R.toneMapping = NeutralToneMapping; R.shadowMap.enabled = tier > 0; R.shadowMap.type = PCFShadowMap; R.shadowMap.autoUpdate = false;
  const real = devicePixelRatio || 1, dpr = Q.soft ? Math.min(real, 1.25) : [Math.min(real, 1.5), Math.min(Math.max(real, 1.25), 2), Math.min(Math.max(real, 1.5), 2)][tier]; let scale = 1, warm = false;
  progress(0.08); await Promise.all([script(`city-${tier === 2 ? 'd' : 'm'}.js?v=6`), script(`robot-${tier === 2 ? 'd' : 'm'}.js?v=6`)]); const TEX = window.HX_TEX; await loadFronts(TEX); progress(0.18); await pause();
  const tile = async (src, k) => { const t = new Texture(await picture(src)); t.wrapS = t.wrapT = RepeatWrapping; t.colorSpace = SRGBColorSpace; t.anisotropy = [1, 4, 8][tier]; t.needsUpdate = true; return t; }, pave = await tile(TEX.pave), tar = await tile(TEX.road);
  const scene = new Scene(), cam = new PerspectiveCamera(45, 1, 0.2, 420);
  scene.fog = new Fog(0xffffff, 26, 150);

  /* ---------- the route ---------- */
  const stops = [], places = [];
  const put = (id, p, x, z, cp, ty, side, day, reach = 1) => {
    p.g.position.set(x, 0, z); if (x) p.g.rotation.y = Math.atan2(cp[0] - x, cp[2] - z) * reach; bake(p.g, p.tick.bind(p)); scene.add(p.g);
    places.push({ p, stop: stops.length, x, z }); stops.push({ id, c: V(...cp), t: V(x, ty, z), side, day });
  };
  put('top', P.gate(), 7.4, -2, [-1.4, 3.1, 14.5], 4.0, 1, 0, 0.8);
  put('software', P.software(), 13, -25, [-1.2, 6.2, -10], 5.9, 1, 0.08);
  put('websites', P.website(), -13, -47, [1.2, 4.6, -31.5], 4.7, -1, 0.16);
  put('automation', P.factory(), 13, -69, [-1, 6.4, -55], 3.2, 1, 0.26);
  put('networks', P.network(), -13.5, -92, [1.6, 6.5, -73.5], 8.2, -1, 0.34); progress(0.25); await pause();
  put('cloud', P.core(), 13.2, -114, [-1.4, 6.6, -96.5], 7.4, 1, 0.42);
  let z = -136; work.forEach((w, i) => { const s = i % 2 ? -1 : 1; put('work', P.billboard(w, i), s * 6.9, z, [-s * 1.2, 4.2, z + 13.5], 4.6, s, 0.47 + 0.13 * (i / Math.max(1, work.length - 1)), 0.75); z -= 17; });
  progress(0.4); await pause();
  if (games.length) { z -= 10; put('games', P.arcade(games), -13.4, z, [1.5, 5.6, z + 17.5], 6.6, -1, 0.74); z -= 16; }
  z -= 8; const lot = P.lot(); put('build', lot, 13, z, [-1.4, 7.2, z + 16.5], 5.6, 1, 0.78); z -= 22;
  ['Talk', 'Plan', 'Build', 'Support'].forEach((n, i) => { put('process', P.arch(i + 1, n), 0, z, [0, 3.2, z + 12.5], 4.2, 1, 0.82 + i * 0.03); z -= 13; });
  z -= 14; const crew = P.founders(people); put('founders', crew, -13.5, z, [2, 5.6, z + 18.5], 6, -1, 0.95); z -= 30;
  const END = z, moon = P.logo(7.2, true); bake(moon); moon.position.set(10, 17, END - 62); scene.add(moon);
  stops.push({ id: 'contact', c: V(0, 6.2, END), t: V(10, 13.5, END - 62), side: 1, day: 1 });
  const n = stops.length, curve = new CatmullRomCurve3(stops.map(s => s.c), false, 'centripetal'), look = new CatmullRomCurve3(stops.map(s => s.t));

  /* ---------- sky and light through the day ---------- */
  const K = { top: ['#5fa3cc', '#5a7fbb', '#02070c'], hor: ['#e4eff3', '#ffc3a0', '#12302f'], low: ['#dfe7e5', '#b9aab0', '#061312'], sun: ['#fff6e6', '#ffb98a', '#8fc6c4'], si: [3.3, 2.7, 0.55], hi: [2.0, 1.3, 0.45], ei: [0.55, 0.5, 0.35] };
  for (const k of ['top', 'hor', 'low', 'sun']) K[k] = K[k].map(c => new Color(c));
  const at = (k, d, out) => { const i = d < 0.5 ? 0 : 1, f = smooth(0, 1, (d - i * 0.5) * 2); return out ? out.copy(K[k][i]).lerp(K[k][i + 1], f) : lerp(K[k][i], K[k][i + 1], f); };
  const su = { top: U.top, hor: U.hor, low: U.low, sun: U.sun, dir: U.dir, night: U.night, t: U.t, nz: { value: noise } };
  const skyM = new ShaderMaterial({ side: BackSide, depthWrite: false, fog: false, uniforms: su, vertexShader: 'varying vec3 d; void main(){ d=position; vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.); gl_Position=p.xyww; }',
    fragmentShader: `uniform vec3 top,hor,low,sun,dir; uniform float night,t; uniform sampler2D nz; varying vec3 d;
      float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}
      void main(){ vec3 v=normalize(d); vec3 c=mix(hor,top,pow(clamp(v.y*1.7,0.,1.),.7)); if(v.y<0.) c=mix(hor,low,min(1.,-v.y*6.));
        float s=max(0.,dot(v,dir)); c+=sun*(pow(s,900.)*3.+pow(s,14.)*.32)*(1.-night*.8);
        if(v.y>.015){ vec2 cu=v.xz/(v.y+.13); float a=texture2D(nz,cu*.052+t*vec2(.0011,.0005)).r, b=texture2D(nz,cu*.17+t*vec2(.0022,.0011)).r; float dn=a*.72+b*.34; float cl=smoothstep(.44,.66,dn)*smoothstep(.015,.17,v.y); float sh=texture2D(nz,cu*.052+t*vec2(.0011,.0005)+dir.xz*.018).r;
          vec3 lt=mix(hor*1.02,vec3(1.)*dot(sun,vec3(.34)),.5*(1.-night)); vec3 cc=mix(lt,mix(hor,top,.55)*.86,smoothstep(.40,.72,sh)*.75); cc+=sun*pow(s,7.)*.35*(1.-night); c=mix(c,mix(cc,top*2.2+vec3(.006,.012,.013),night*.92),cl*(.90-night*.35)); }
        if(night>.02&&v.y>.03){ vec2 su=v.xz/(v.y+.55)*46., sc=floor(su), sf=fract(su)-.5; float r=h(vec3(sc,2.)), r2=h(vec3(sc,5.)); vec2 of=(vec2(h(vec3(sc,7.)),h(vec3(sc,9.)))-.5)*.6; float dd=length(sf-of)/max(fwidth(su.y),.02); c+=vec3(.85,.95,1.)*step(.80,r)*exp(-dd*dd*(.5+r2))*(.35+.65*r2)*(.7+.3*sin(t*2.+r2*40.))*smoothstep(.05,.3,v.y)*night; }
        c+=(h(vec3(gl_FragCoord.xy,1.))-.5)/160.; gl_FragColor=vec4(c,1.); }` });
  const sky = new Mesh(new SphereGeometry(300, 32, 20), skyM); sky.frustumCulled = false; sky.renderOrder = 0.5; scene.add(sky);
  const sun = new DirectionalLight(0xffffff, 3), hemi = new HemisphereLight(0xffffff, 0xb8c0be, 1); scene.add(sun, sun.target, hemi);
  if (tier) { sun.castShadow = true; sun.shadow.mapSize.setScalar(tier === 2 ? 3072 : small ? 1536 : 2048); const c = sun.shadow.camera; c.left = c.bottom = -36; c.right = c.top = 36; c.far = 140; sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.045; }
  const envs = [];

  /* ---------- ground, road, sea ---------- */
  const gu = { lx: { value: V(0, 0, 0) } };
  const roadM = new MeshLambertMaterial(); roadM.onBeforeCompile = s => {
    Object.assign(s.uniforms, { uT: U.t, uN: U.night, uL: gu.lx, tar: { value: tar }, nz: { value: noise } });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW=(modelMatrix*vec4(position,1.)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vW; uniform float uT,uN; uniform vec3 uL; uniform sampler2D tar,nz; float gG;')
      .replace('#include <color_fragment>', `float ax=abs(vW.x), fw=fwidth(vW.x)+.002, fz=fwidth(vW.z)+.002; float cz=abs(mod(vW.z+36.,22.)-11.), cs=mod(vW.z+36.,22.)-11.;
        vec3 a=texture2D(tar,vW.xz*.22).rgb; a*=mix(.82,1.16,texture2D(nz,vW.xz*.013).r)*(1.-.10*exp(-pow((ax-1.55)*2.6,2.))); diffuseColor.rgb=a*.92;
        float off=smoothstep(1.7,1.7+fz,cz); float wear=.72+.28*smoothstep(.35,.6,texture2D(nz,vW.xz*.31).g);
        float zeb=step(.5,fract(vW.x*1.02+.5))*(1.-smoothstep(.36,.36+fz,abs(cz-2.25)))*step(ax,3.2); float cd=step(.5,fract(vW.x*.42))*(1.-smoothstep(.045,.045+fz,abs(cs)))*step(4.6,ax);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.82,.80),max(zeb,cd)*wear*.9);
        float dash=step(.45,fract(vW.z*.22+uT*.12))*(1.-smoothstep(.065,.065+fw,ax))*step(2.9,cz); float edge=(1.-smoothstep(.045,.045+fw,abs(ax-3.02)))*off;
        float run=exp(-abs(vW.z-uL.z-3.)*.22)*step(uL.z-.5,vW.z)*exp(-pow((vW.x-uL.x)*2.2,2.))*uL.y;
        gG=dash*.9+edge*(.45+.55*smoothstep(.86,1.,fract(-vW.z*.03-uT*.18)))+run*.8; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.33,.8,0.),clamp(gG,0.,1.)*mix(wear,1.,.5));
        diffuseColor.rgb*=mix(.62,1.,smoothstep(0.,.35,min(abs(ax-3.3)+(1.-off)*9.,abs(cz-1.98)+step(ax,3.3)*9.)));`)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vec3(.33,.8,0.)*gG*(.10+uN*.9);');
  };
  const paveM = new MeshLambertMaterial(); paveM.onBeforeCompile = s => { s.uniforms.pv = { value: pave }; s.uniforms.nz = { value: noise }; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW=(modelMatrix*vec4(position,1.)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vW; uniform sampler2D pv,nz;').replace('#include <color_fragment>', 'float kerb=smoothstep(3.62,3.60,abs(vW.x)); diffuseColor.rgb=texture2D(pv,vW.xz*.21).rgb*mix(.88,1.08,texture2D(nz,vW.xz*.017).r); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80)*mix(.93,1.05,texture2D(nz,vW.xz*.6).g)*(1.-.4*smoothstep(.02,.0,abs(fract(vW.z*.5)-.5))),kerb); diffuseColor.rgb*=1.-.3*smoothstep(.03,.0,abs(abs(vW.x)-3.62));'); };
  const CURB = 0.12, len = 60 - END + 8, road = new Mesh(new PlaneGeometry(240, len, 1, 1), roadM); road.rotation.x = -Math.PI / 2; road.position.set(0, -CURB, 60 - len / 2); road.receiveShadow = true; scene.add(road);
  { const g = new Shell(); for (let c = 66; c > END - 8; c -= 22) { const z1 = Math.min(c - 3 - 1.98, 60), z0 = Math.max(c - 25 + 1.98 + 0, END - 8); if (z1 - z0 < 0.5) continue; for (const s of [-1, 1]) g.slab(s * (3.3 + 58), (z0 + z1) / 2, 116, z1 - z0, -0.25, 0.5, '#ffffff'); } const m = new Mesh(g.geometry(), paveM); m.receiveShadow = true; scene.add(m); }
  const quay = new Mesh(new BoxGeometry(240, 2, 1), M.white); quay.position.set(0, -0.98, END - 8); scene.add(quay);
  const sea = new Mesh(new PlaneGeometry(500, 260), new ShaderMaterial({ transparent: false, uniforms: { ...su, fc: { value: new Color() } }, vertexShader: 'varying vec3 w; void main(){vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; gl_Position=projectionMatrix*viewMatrix*p;}',
    fragmentShader: `uniform vec3 hor,top; uniform float t; uniform sampler2D nz; varying vec3 w; void main(){ float D=length(w-cameraPosition), fd=1./(1.+D*.035); vec2 n1=texture2D(nz,w.xz*vec2(.021,.055)+t*vec2(.006,.011)).rg-.42, n2=texture2D(nz,w.xz*vec2(.07,.19)-t*vec2(.011,-.021)).rg-.45; float r=clamp(.5+(n1.x*1.3+n2.x*.9*fd)*1.9,0.,1.), far=smoothstep(0.,170.,D); vec2 o=(n1*7.+n2*4.*fd);
      vec3 c=mix(top*1.5+vec3(.004,.014,.016),hor,far*.75+r*r*.16); float col=exp(-pow((w.x+o.x*2.2-10.)/(5.5+far*4.),2.)); c+=vec3(.5,.62,.58)*col*pow(r,3.)*.9; float g=exp(-pow((w.x+o.x*2.-1.)/(3.+far*4.),2.)); c+=vec3(.2,.55,0.)*g*pow(r,3.)*.7; gl_FragColor=vec4(c,1.); }` }));
  sea.rotation.x = -Math.PI / 2; sea.position.set(0, -0.9, END - 138); scene.add(sea);

  /* ---------- city blocks ---------- */
  const segD = (x, zz, a, b) => { const dx = b.x - a.x, dz = b.z - a.z, k = clamp(((x - a.x) * dx + (zz - a.z) * dz) / (dx * dx + dz * dz)); return Math.hypot(x - a.x - dx * k, zz - a.z - dz * k); };
  const free = (x, zz, r) => { if (x > 0 && x < 21 + r && zz > -5 - r && zz < 24) return false; if (zz > -17 && x < 0 && x > -19 && zz < 20) return false; for (const s of stops) { if (s.id === 'contact') { if (Math.abs(zz - END) < 11 && Math.abs(x) < 19) return false; continue; } if (Math.hypot(x - s.t.x, zz - s.t.z) < r + (s.id === 'work' ? 6.6 : s.id === 'process' ? 0 : 7.2)) return false; if (s.id !== 'process' && (segD(x, zz, s.c, s.t) < r + (s.id === 'work' ? 4.6 : 2.6) || ((small || /cloud|games|build|founders/.test(s.id)) && s.id !== 'top' && segD(x, zz, V(s.c.x, 0, s.c.z + 11), s.t) < r + (small && /soft|web|auto|net/.test(s.id) ? 4.4 : 2)))) return false; } return true; };
  const STY = ['punch', 'ribbon', 'curtain', 'balcony', 'fins', 'screen'], TONE = ['#ffffff', '#f3f1ec', '#e9edee', '#fbfaf6', '#d9dedf', '#e6ddd0', '#c9d2d4', '#f7f7f5'], chunks = [], bands = new Map(), CH = 34, ao = [];
  const bandOf = zz => { const k = Math.floor(zz / CH); if (!bands.has(k)) bands.set(k, new Shell()); return bands.get(k); };
  let hitN = 0; for (let c = 63; c > END - 4; c -= 22) for (const s of [-1, 1]) { const z1 = c - 1.98 - 0.55, z0 = c - 22 + 1.98 + 0.55, back = tier ? 6 : 3;
    for (let row = 0; row < back; row++) { const D = 5.2, x = s * (6.7 + D / 2 + row * 7.1 + (row > 1 ? 2.2 : 0)); let zz = z1; while (zz - z0 > 3.8) { const cnt = Math.min(3 + Math.floor(rnd() * 3), Math.floor((zz - z0 - 0.24) / PW)), w = cnt * PW + 0.24, cx = zz - w / 2, dd = (row ? 4 : 4 + Math.floor(rnd() * 2)) * PW + 0.24, px = s * (6.7 + dd / 2 + row * 7.1 + (row > 1 ? 2.2 : 0)); zz -= w + (rnd() < 0.35 ? 0.9 : 0.06); if (cx > 44 || cx < END + 1 || !free(px, cx, Math.max(w, dd) / 2 * 1.05)) continue;
      const tall = rnd() < 0.10 + row * 0.02, n = Math.round((row === 0 ? 3 + rnd() * 5 : 5 + rnd() * 6 + row * 1.5) + (tall ? 9 + rnd() * 5 : 0)), st = tall ? ['curtain', 'fins', 'curtain', 'ribbon'][Math.floor(rnd() * 4)] : STY[Math.floor(rnd() * 6)]; bandOf(cx).building(px, cx, dd, w, n, st, TONE[Math.floor(rnd() * TONE.length)], rnd, row < (tier ? 2 : 1), row < (tier ? 2 : 1)); ao.push([px, cx, dd / 2, w / 2]); hitN++; } } }
  [...bands].sort((a, b) => b[0] - a[0]).forEach(([k, g]) => { const m = g.mesh(); m.frustumCulled = false; m.renderOrder = -k * 0.001; scene.add(m); chunks.push({ m, a: k * CH - 4, b: k * CH + CH + 4 }); });
  // soft contact shade where walls and places meet the ground
  for (const q of places) if (q.x) { const [hx, hz] = { work: [3, 1], top: [5.3, 1.4] }[stops[q.stop].id] || [4.6, 4]; ao.push([q.x, q.z, hx, hz, q.p.g.rotation.y]); }
  { const p = [], c = [], ix = []; for (const [x, z, a, b, ry = 0] of ao) { const co = Math.cos(ry), si = Math.sin(ry), at = (u, v) => p.push(x + u * co + v * si, 0.012, z - u * si + v * co); const e = 1.5, k = p.length / 3, I = [[-a, -b], [a, -b], [a, b], [-a, b]]; I.forEach(([u, v]) => { at(u, v); c.push(0, 0, 0, 0.5); }); I.forEach(([u, v]) => { at(u + Math.sign(u) * e, v + Math.sign(v) * e); c.push(0, 0, 0, 0); }); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; ix.push(k + i, k + 4 + j, k + 4 + i, k + i, k + j, k + 4 + j); } } const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3)); g.setAttribute('color', new BufferAttribute(new Float32Array(c), 4)); g.setIndex(ix); const m = new Mesh(g, new MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: 2, polygonOffset: true, polygonOffsetFactor: -2 })); m.frustumCulled = false; m.renderOrder = 1; scene.add(m); }
  progress(0.5); await pause();

  // trees and lamps along both kerbs
  const kerb = (x, zz, r) => Math.abs((((zz + 36) % 22) + 22) % 22 - 11) > 3.4 && !stops.some(q => q.id !== 'process' && q.t.x * x > 0 && segD(x, zz, small ? V(q.c.x * 1, 0, q.c.z + 10) : q.c, q.t) < r) && !stops.some(q => q.id === 'process' && Math.abs(q.t.z - zz) < 2.7) && !(zz > -4 && x > 0) && !(x < 0 && zz > 9.5 && zz < 15);
  const ts = [], ls = []; for (let zz = 26, i = 0; zz > END + 5; zz -= small ? 5.2 : 3.9, i++) for (const s of [-1, 1]) { const z2 = zz + (rnd() - 0.5) * 0.6; if (kerb(s * 4.75, z2, small ? 5.2 : 3.6)) ts.push([s * 4.75, z2]); } plant(scene, ts, rnd);
  for (let zz = 22; zz > END + 3; zz -= 11) for (const s of [-1, 1]) if (kerb(s * 4.05, zz, 3)) ls.push([s * 4.05, zz, s]); lamps(scene, ls);

  // flying traffic
  const CN = tier ? (small ? 16 : 34) : 9, cars = pod(CN), cd = []; for (let i = 0; i < CN; i++) cd.push([(i % 2 ? 1 : -1) * (7.6 + (i % 5) * 3.4), 10.5 + (i % 7) * 1.6, rnd(), 5 + rnd() * 6, i % 2 ? 1 : -1]); scene.add(cars);

  const lynx = await makeLynx(); scene.add(lynx.root, lynx.trail);

  const lynxShade = new Mesh(new PlaneGeometry(1.8, 3.5), new ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: 'varying vec2 u; void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 u; void main(){float d=length(u); gl_FragColor=vec4(0.,0.,0.,.5*pow(max(0.,1.-d),1.4));}' })); lynxShade.rotation.x = -Math.PI / 2; lynxShade.renderOrder = 2; scene.add(lynxShade);

  /* ---------- free play ---------- */
  const spots = []; for (const id of ['software', 'websites', 'automation', 'networks', 'cloud', 'work', 'games', 'build', 'process', 'founders']) { const s = stops.find(q => q.id === id); if (!s) continue; const dx = s.c.x - s.t.x, dz = s.c.z - s.t.z, l = Math.hypot(dx, dz), f = id === 'work' ? 3.4 : id === 'process' ? 0 : 6.4; spots.push({ id, x: id === 'process' ? 0 : s.t.x + dx / l * f, z: id === 'process' ? s.t.z : s.t.z + dz / l * f }); }
  spots.push({ id: 'contact', x: 0.6, z: END - 4.4 }, { id: 'secret', x: 31, z: -47 });
  const G = freePlay({ scene, stops, walls: ao, posts: [...ts.map(q => [q[0], q[1], 0.35]), ...ls.map(q => [q[0], q[1], 0.12])], spots, END, CURB, small });

  /* ---------- frame ---------- */
  const city = twoLayers(R, Q.aa, Q.soft);
  scene.traverse(x => { if (x.isLight) x.layers.enableAll(); });
  const STILL = /[?&]still/.test(location.search), o = new Object3D(), S = { u: 0, mx: 0, my: 0, mode: null, vu: 0 }, cur = { mx: 0, my: 0, u: 0, day: 0, lx: 6, lz: 3, face: 0, go: 0 };
  let ease = 0, W = 1, H = 1, tall = false, last = 0, fr = 0, shZ = 1e9, shD = 9, sdt = 0.016, pz = 0; const cp = V(0, 0, 0), ct = V(0, 0, 0), fwd = V(0, 0, 0), sc = new Color();
  const resize = () => { W = canvas.clientWidth; H = canvas.clientHeight; const nat = Math.min(real, tier ? 3 : 2, Math.sqrt(5.5e6 / Math.max(1, W * H))); if (Math.abs(R.getPixelRatio() - nat) > 1e-3 || canvas.width !== Math.floor(W * nat) || canvas.height !== Math.floor(H * nat)) { R.setPixelRatio(nat); R.setSize(W, H, false); } const z = dpr * scale * (Q.soft ? (quick ? 0.8 : 1.16) : 1); city.fit(W * z, H * z, canvas.width, canvas.height); tall = W / H < 0.95; cam.aspect = W / H; cam.fov = tall ? 58 : W / H < 1.35 ? 52 : 45; };
  let quick = false, calm = 0; resize(); S.day = 0;

  // where it waits at each stop, and the road between: points at equal distances, so equal scrolling is always equal running
  let pathT = null, path = []; const on = { x: 0, z: 0 };
  const waits = st => { const ddx = st.c.x - st.t.x, ddz = st.c.z - st.t.z, dl = Math.hypot(ddx, ddz), far = { top: tall ? 0.95 : 4.9, work: 3.6, process: tall ? 0.6 : 3.4, founders: 5.6, networks: 5.6, cloud: tall ? 4.6 : 5.3, software: 5.4 }[st.id] || (tall ? 5.9 : 6.3), off = { top: tall ? 1.6 : -0.9, process: tall ? 1.4 : 2.0, networks: -1.5 }[st.id] ?? (tall ? 0.4 : st.side * -1.2); return st.id === 'contact' ? { x: tall ? 1.6 : 2.6, z: END - 4.6 } : st.id === 'process' ? { x: off, z: st.t.z + far } : { x: st.t.x + (ddx / dl) * far + (ddz / dl) * off, z: st.t.z + (ddz / dl) * far - (ddx / dl) * off }; };
  const makePath = () => { path = stops.map((s, i) => { const A = waits(s); if (i === n - 1) return { ...A, len: 0, d: [0], p: [A] }; const B = waits(stops[i + 1]), lane = s.id === 'process' && stops[i + 1].id === 'process' ? A.x : tall ? 0.8 : 0.4, p = [], d = [0]; for (let k = 0; k <= 64; k++) { const f = k / 64, a = clamp(f / 0.42), b = clamp((f - 0.58) / 0.42), x = f < 0.5 ? lerp(A.x, lane, 1 - (1 - a) ** 2) : lerp(lane, B.x, b * b); p.push({ x, z: lerp(A.z, B.z, f) }); if (k) d.push(d[k - 1] + Math.hypot(x - p[k - 1].x, p[k].z - p[k - 1].z)); } return { ...A, len: d[64], d, p }; }); };
  const along = u => { const i = Math.min(n - 2, Math.floor(u)), q = path[i], s = (u - i) * q.len; let k = 1; while (k < 64 && q.d[k] < s) k++; const f = clamp((s - q.d[k - 1]) / (q.d[k] - q.d[k - 1])); on.x = lerp(q.p[k - 1].x, q.p[k].x, f); on.z = lerp(q.p[k - 1].z, q.p[k].z, f); };

  function frame(now) {
    const t = now / 1000, gap = t - last || 0.016, dt = sdt = STILL ? 0.12 : lerp(sdt, Math.min(0.05, gap), 0.35), first = !last, e = k => 1 - Math.exp(-dt * k); last = t;
        cur.mx += (S.mx - cur.mx) * e(3); cur.my += (S.my - cur.my) * e(3); su.t.value = t % 1000;
    G.step(dt, t, tall); let u = clamp(S.u, 0, n - 1); if (G.on) { u = 0; let bd = 1e9; stops.forEach((q, k) => { const w = Math.abs(q.t.z - G.z); if (w < bd) { bd = w; u = k; } }); } const gm = smooth(0, 1, G.mix); const i = Math.min(n - 2, Math.floor(u)), f = u - i, a = stops[i], b = stops[i + 1], travel = Math.sin(f * Math.PI);
    curve.getPoint(u / (n - 1), cp); ct.copy(a.t).lerp(b.t, smooth(0.25, 0.85, f)); fwd.set(cp.x * 0.4, cp.y * 0.72, cp.z - 16); ct.lerp(fwd, Math.pow(travel, 0.8) * 0.72);
    const idle = reduced ? 0 : 1; cp.x += cur.mx * 0.9 + Math.sin(t * 0.3) * 0.2 * idle; cp.y += -cur.my * 0.6 + Math.sin(t * 0.43) * 0.1 * idle;
    if (tall) { const k = 1 - travel * 0.7; const B = s => ({ top: 4.2, work: 4.2, build: 12, cloud: 9, games: 9, contact: 0, process: 5, founders: 10 })[s.id] ?? 7; cp.z += lerp(B(a), B(b), smooth(0.2, 0.8, f)) * k; cp.y += 1.2 * k; }
    if (gm) { cp.lerp(G.cp, gm); ct.lerp(G.ct, gm); } cam.position.copy(cp); cam.lookAt(ct); cam.rotation.z += Math.sin(f * 6.283) * 0.03 * (b.side - a.side) * idle * (1 - gm); const fz = gm > 0.3 ? cam.getWorldDirection(fwd).z : -1, ahead = fz > -0.75, behind = fz < 0.75;
    const sh = lerp(a.side, b.side, smooth(0.2, 0.8, f)) * (1 - travel * 0.55), up = 1 - travel * 0.5;
    cam.setViewOffset(W, H, tall ? 0 : -sh * W * (W / H < 1.35 ? 0.2 : 0.19) * (1 - gm), (1 - gm) * (tall ? H * lerp(a.id === 'build' ? 0.31 : 0.2, b.id === 'build' ? 0.31 : 0.2, smooth(0.2, 0.8, f)) * up : H * 0.08), W, H);

    // time of day
    const want = S.mode === 'day' ? 0.08 : S.mode === 'night' ? 1 : lerp(a.day, b.day, f); cur.day += (want - cur.day) * (last ? e(S.mode ? 2.2 : 5) : 1); const d = cur.day; S.day = d;
    for (const k of ['top', 'hor', 'low', 'sun']) at(k, d, su[k].value); su.night.value = smooth(0.45, 0.9, d);
    const el = lerp(0.95, -0.05, smooth(0, 0.62, d)); su.dir.value.set(-0.55, Math.max(0.04, el), -0.62).normalize();
    scene.fog.color.copy(su.hor.value); scene.fog.near = lerp(38, 26, d); scene.fog.far = lerp(175, 150, d);
    sun.color.copy(su.sun.value); sun.intensity = at('si', d); hemi.intensity = at('hi', d); hemi.color.copy(su.top.value).lerp(su.hor.value, 0.6); hemi.groundColor.copy(su.low.value);
    // the shadow map moves in whole texels, so shadow edges never shimmer
    { const D = V(d > 0.6 ? 20 : -26, d > 0.6 ? 40 : 24 + 26 * (1 - smooth(0, 0.6, d)), d > 0.6 ? 26 : 30), tz = lerp(cp.z - 17, G.z, gm); sun.target.position.set(0, 0, tz); sun.position.copy(D).add(sun.target.position); if (tier) { const f = D.clone().normalize(), rx = V(0, 1, 0).cross(f).normalize(), uy = f.clone().cross(rx), tx = 72 / sun.shadow.mapSize.x, q = sun.target.position, a = q.dot(rx), b = q.dot(uy), m = rx.multiplyScalar(Math.round(a / tx) * tx - a).add(uy.multiplyScalar(Math.round(b / tx) * tx - b)); q.add(m); sun.position.add(m); } }
    if (tier && envs.length) { scene.environment = envs[Math.round(d * 6)]; scene.environmentIntensity = at('ei', d); } else hemi.intensity *= 1.1;
    for (const c of chunks) c.m.visible = !warm || ((ahead ? c.a - cp.z < scene.fog.far : c.a - cp.z < 14) && (behind ? c.b - cp.z > -scene.fog.far : c.b - cp.z > -14)); if (tier) { const mv = Math.abs(cp.z - shZ) > (ease ? 1.6 : tier === 2 ? 0.02 : 0.5) || Math.abs(d - shD) > 0.02; if (!warm || (mv && (tier === 2 || fr % 2 === 0)) || fr % (ease ? 30 : tier === 2 ? 2 : 5) === 0) { R.shadowMap.needsUpdate = true; shZ = cp.z; shD = d; } fr++; }
       sky.position.copy(cp);
    M.lime.emissiveIntensity = 0.12 + su.night.value * 0.6; M.glass.emissiveIntensity = su.night.value * 0.55;

    // places wake up as you reach them
    for (const q of places) { const near = G.on ? smooth(46, 24, Math.hypot(q.x - G.x, q.z - G.z)) : clamp(1.05 - Math.abs(u - q.stop) * 1.15 + (u > q.stop ? 0.35 : 0)), dz = q.z - cp.z, rg = tier ? 95 : 72; q.p.g.visible = !warm || ((ahead ? dz < rg : dz < 14) && (behind ? dz > -rg : dz > -14)); if (q.p.g.visible) q.p.tick(reduced ? 20 : t, dt, near, G.on ? 0 : u - q.stop); }
    moon.visible = sea.visible = !warm || cp.z < END + 120; moon.position.y = 17 + Math.sin(t * 0.5) * 0.25 * idle; moon.rotation.y = -0.1 + cur.mx * 0.12;
    if (tall) { moon.position.x = 0; moon.scale.setScalar(4.9); stops[n - 1].t.x = 0; } else { moon.position.x = 10; moon.scale.setScalar(7.2); stops[n - 1].t.x = 10; }

    // The lynx runs on a measured path. Where it is depends only on how far the visitor has scrolled, so its speed is the scroll speed, forwards and backwards.
    if (pathT !== tall) { pathT = tall; makePath(); } if (G.on) { on.x = G.x; on.z = G.z; } else along(u);
    const home = !G.on && u < 0.05, st = stops[Math.round(u)], pc = st.id === 'contact'; if (first) { cur.px = on.x; cur.pz = on.z; cur.sp = 0; cur.face = tall ? 1.75 : 2.05; }
    const vt = clamp(gap, 0.004, 0.1), dx = on.x - cur.px, dz = on.z - cur.pz, ds = Math.hypot(dx, dz), v = STILL ? 0 : ds / vt; cur.px = cur.lx = on.x; cur.pz = cur.lz = on.z; cur.sp += (v - cur.sp) * (1 - Math.exp(-vt * 14)); cur.on = cur.sp > (cur.on ? 0.25 : 0.6);
    const rest = G.on ? G.face : pc ? 0.35 : home ? (tall ? 1.75 : 2.05) : Math.atan2(-(cp.x - cur.lx), -(cp.z - cur.lz)) + 0.85 * st.side, want2 = G.on ? G.face : cur.on && ds > 1e-5 ? Math.atan2(-dx, -dz) : cur.on ? cur.want : rest; cur.want = want2;
    let df = ((want2 - cur.face + Math.PI * 3) % (Math.PI * 2)) - Math.PI; if (df < -Math.PI) df += Math.PI * 2; const tr = clamp(df * (1 - Math.exp(-dt * (cur.on ? 9 : 3))), -10 * dt, 10 * dt); cur.face += tr;
    // steps are counted from the distance covered in the direction it faces; turning on the spot takes small steps
    const fw = ds < 1e-6 ? 0 : (-Math.sin(cur.face) * dx - Math.cos(cur.face) * dz), spin = Math.abs(tr) * 0.32, foot = Math.abs(fw) > spin ? fw : spin;
    const onP = !G.on && tall && u < 0.6 ? smooth(1.2, 0.2, Math.hypot(cur.lx - path[0].x, cur.lz - path[0].z)) : 0, ground = G.on ? G.ground(cur.lx, cur.lz) + G.y : -CURB * (1 - smooth(3.1, 3.5, Math.abs(cur.lx))) + onP * 0.8; lynx.root.position.set(cur.lx, ground, cur.lz); lynx.root.rotation.y = cur.face;
    lynx.tick(dt, reduced ? 0 : t, Math.max(cur.sp, Math.abs(tr / dt) * 0.32) / SIZE, foot / SIZE, [-cur.mx + (pc ? 0 : home ? 0.7 : 0.55 * st.side), cur.my], tr / dt); gu.lx.value.set(cur.lx, G.on ? 0 : clamp(cur.sp / 10), cur.lz); lynxShade.position.set(cur.lx, (G.on ? ground - G.y : ground) + 0.02, cur.lz); lynxShade.rotation.z = cur.face;
    const L = 170; for (let k = 0; k < CN; k++) { const c = cd[k], zz = cp.z + 30 - ((((c[2] * L + t * c[3] * c[4] * idle + cp.z) % L) + L) % L); o.rotation.set(Math.sin(t * 0.8 + k) * 0.02, c[4] > 0 ? 0 : Math.PI, Math.sin(t * 0.6 + k * 2) * 0.05); o.position.set(c[0], c[1] + Math.sin(t * 0.7 + k) * 0.12, zz); o.scale.setScalar(zz < END ? 0.0001 : 1.15); o.updateMatrix(); cars.setMatrixAt(k, o.matrix); } cars.instanceMatrix.needsUpdate = true;
    // without a graphics chip: a lighter picture while the city moves past, a finer one when it stands still
    if (Q.soft && !STILL && warm) { calm = Math.abs(S.vu) > 0.03 || (G.on && G.sp > 0.3) ? 0 : calm + gap; const q = calm < 0.35; if (q !== quick) { quick = q; resize(); } }
    city.render(scene, cam);
  }
  /* ---------- everything is made ready behind the loading screen, so nothing stalls on the way ---------- */
  progress(0.55); await pause();
  if (tier) { const pm = new PMREMGenerator(R), es = new Scene(); es.add(new Mesh(new SphereGeometry(50, 24, 16), skyM)); for (let k = 0; k < 7; k++) { const d = k / 6; for (const c of ['top', 'hor', 'low', 'sun']) at(c, d, su[c].value); su.night.value = smooth(0.45, 0.9, d); su.dir.value.set(-0.55, Math.max(0.04, lerp(0.95, -0.05, smooth(0, 0.62, d))), -0.62).normalize(); envs.push(pm.fromScene(es, 0.02).texture); await pause(); } }
  frame(performance.now()); progress(0.7); if (R.compileAsync) await R.compileAsync(scene, cam).catch(() => {}); progress(0.82); await pause();
  for (const q of places) if (q.p.texs) for (const x of await q.p.texs) R.initTexture(x);
  const seen = new Set(); scene.traverse(x => { const m = x.material; if (m && m.map && !seen.has(m.map)) { seen.add(m.map); R.initTexture(m.map); } });
  scene.traverse(x => { if (x.isMesh) { x.userData.fc = x.frustumCulled; x.userData.vi = x.visible; x.frustumCulled = false; } }); frame(performance.now()); scene.traverse(x => { if (x.isMesh) x.frustumCulled = x.userData.fc; }); warm = true; progress(0.9); await pause();
  const px = new Uint8Array(4), gl = R.getContext(), time = async u => { S.u = u; const a = []; for (let i = 0; i < 6; i++) { const s = performance.now(); frame(s + i); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); a.push(performance.now() - s); if (i % 3 === 2) await pause(); } a.sort((x, y) => x - y); return a[2]; };
  let ms = await time(0.5); ms = Math.max(ms, await time(Math.min(5, n - 2))); S.u = 0; last = 0; progress(1);

  /* ---------- sharpness follows the real frame rate ---------- */
  let fast = 0, slow = 0, lastF = 0; const setScale = s => { s = clamp(s, Q.soft ? 0.5 : Math.min(1, Math.max(0.7, 1 / dpr)), 1); if (/[?&]still/.test(location.search)) return; if (Math.abs(s - scale) > 0.02) { scale = s; resize(); } };
  if (ms > 15) setScale(Math.sqrt(15 / ms));
  const govern = now => { const g = now - lastF; lastF = now; if (g > 250) return; if (g > 23) { slow += g > 40 ? 2 : 1; fast = 0; } else { slow = Math.max(0, slow - 0.6); fast++; } if (slow > 14) { slow = 0; const was = scale; setScale(scale * 0.88); if (scale === was && ease < 2) { ease++; if (ease === 1) { lynx.lighter(); cars.count = Math.ceil(CN / 3); } else try { sessionStorage.hxTier = Math.max(0, tier - 1); } catch { /* private window */ } } } if (fast > 900 && scale < 1 && ms < 15) { fast = 0; setScale(scale * 1.08); } };

  const ray = new Raycaster(), v2 = new Vector2(), hv = V(0, 0, 0), bx = places.map(q => new Box3(V(q.x - 5.4, 0, q.z - 4), V(q.x + 5.4, /software|cloud|games/.test(stops[q.stop].id) ? 12.5 : 8.5, q.z + 4)));
  const pick = (x, y) => { v2.set((x / W) * 2 - 1, -(y / H) * 2 + 1); ray.setFromCamera(v2, cam); let best = -1, bd = 1e9; places.forEach((q, i) => { if (q.p.g.visible && ray.ray.intersectBox(bx[i], hv)) { const d = hv.distanceTo(cam.position); if (d < bd) { bd = d; best = q.stop; } } }); return best; };
  return { S, G, spots, END, walls: ao, R, scene, cam, lynx, cur, city, along: x => { along(x); return { ...on }; }, info: R.info, frame: now => { govern(now); frame(now); }, resize, stops, lot, crew, pick, ms, tier, get scale() { return scale; } };
}
