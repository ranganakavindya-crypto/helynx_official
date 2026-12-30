/* Free play: the visitor drives the lynx, finds the glowing cores and learns what each place does. World side: moving, walls, camera, cores. */
import { Group, InstancedMesh, IcosahedronGeometry, TorusGeometry, CylinderGeometry, MeshBasicMaterial, Object3D, Vector3, Color, AdditiveBlending, DoubleSide, ShaderMaterial } from 'three';
import { clamp, lerp, smooth, LIME } from './kit.js';

export function freePlay({ scene, stops, walls, posts, spots, END, CURB, small }) {
  const G = { on: false, mix: 0, x: 0, z: 0, y: 0, vy: 0, face: 0, sp: 0, yaw: 0, pitch: 0.2, turnCam: 0, cp: new Vector3(), ct: new Vector3(), got: new Set(), near: -1, in: { x: 0, y: 0, run: false, jump: false }, onGet: null, onStep: null };
  // cores: a bright crystal, a turning ring and a beam that can be seen from far away
  const N = spots.length, g = new Group(), core = new InstancedMesh(new IcosahedronGeometry(0.34, 0), new MeshBasicMaterial({ color: 0xd8ff8a, toneMapped: false }), N), shell = new InstancedMesh(new TorusGeometry(0.72, 0.035, 8, 40), new MeshBasicMaterial({ color: LIME, toneMapped: false }), N * 2);
  const beam = new InstancedMesh(new CylinderGeometry(0.34, 0.62, 26, 20, 1, true), new ShaderMaterial({ transparent: true, depthWrite: false, side: DoubleSide, blending: AdditiveBlending, vertexShader: 'varying float h; void main(){ h=uv.y; gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.); }', fragmentShader: 'varying float h; void main(){ gl_FragColor=vec4(.36,.85,.05,.42*pow(1.-h,2.2)); }' }), N); beam.renderOrder = 5;
  for (const m of [core, shell, beam]) { m.frustumCulled = false; g.add(m); } g.visible = false; scene.add(g); const o = new Object3D(), gone = new Float32Array(N).fill(-1);
  const place = t => { for (let i = 0; i < N; i++) { const s = spots[i], a = G.got.has(i), k = a ? clamp((t - gone[i]) / 0.55) : 0, q = a ? 1 - k : 1, y = 1.25 + Math.sin(t * 1.7 + i) * 0.12 + k * 3.2; o.position.set(s.x, y, s.z); o.rotation.set(t * 0.7, t * 1.3 + i, 0); o.scale.setScalar(Math.max(1e-4, q * (1 + k))); o.updateMatrix(); core.setMatrixAt(i, o.matrix);
    for (let j = 0; j < 2; j++) { o.rotation.set(1.1 + j * 1.2 + Math.sin(t + i) * 0.2, t * (j ? -1.1 : 0.9), 0); o.scale.setScalar(Math.max(1e-4, q * (1 + k * 2.4) * (1 - j * 0.16))); o.updateMatrix(); shell.setMatrixAt(i * 2 + j, o.matrix); }
    o.rotation.set(0, 0, 0); o.position.y = 13; o.scale.set(Math.max(1e-4, q), 1, Math.max(1e-4, q)); if (q < 0.02) o.scale.setScalar(1e-4); o.updateMatrix(); beam.setMatrixAt(i, o.matrix); } core.instanceMatrix.needsUpdate = shell.instanceMatrix.needsUpdate = beam.instanceMatrix.needsUpdate = true; };

  const cross = z => Math.abs((((z + 36) % 22) + 22) % 22 - 11), ground = (x, z) => -CURB * (1 - Math.min(smooth(3.1, 3.5, Math.abs(x)), smooth(1.8, 2.15, cross(z))));
  G.ground = ground;
  // keep a round body out of every wall, tree and lamp
  const R = 0.8, push = (p, r) => { for (const [bx, bz, hx, hz, ry = 0] of walls) { if (Math.abs(bz - p.z) > 9 + hz || Math.abs(bx - p.x) > 9 + hx) continue; const c = Math.cos(ry), s = Math.sin(ry), dx = p.x - bx, dz = p.z - bz, u = dx * c - dz * s, v = dx * s + dz * c, ou = hx + r - Math.abs(u), ov = hz + r - Math.abs(v); if (ou <= 0 || ov <= 0) continue; let nu = u, nv = v; if (ou < ov) nu = Math.sign(u || 1) * (hx + r); else nv = Math.sign(v || 1) * (hz + r); p.x = bx + nu * c + nv * s; p.z = bz - nu * s + nv * c; }
    for (const [x, z, pr] of posts) { const dx = p.x - x, dz = p.z - z, d = Math.hypot(dx, dz), m = pr + r * 0.55; if (d < m && d > 1e-4) { p.x = x + dx / d * m; p.z = z + dz / d * m; } } };
  const inside = (x, z, r) => { for (const [bx, bz, hx, hz, ry = 0] of walls) { if (Math.abs(bz - z) > 9 + hz || Math.abs(bx - x) > 9 + hx) continue; const c = Math.cos(ry), s = Math.sin(ry), dx = x - bx, dz = z - bz; if (Math.abs(dx * c - dz * s) < hx + r && Math.abs(dx * s + dz * c) < hz + r) return true; } return false; };

  G.start = (x, z, face) => { Object.assign(G, { on: true, x, z, y: 0, vy: 0, face, yaw: face, pitch: 0.2, sp: 0, vx: 0, vz: 0, dist: 6 }); G.got.clear(); gone.fill(-1); g.visible = true; };
  G.stop = () => { G.on = false; g.visible = false; };
  const p = { x: 0, z: 0 };
  G.step = (dt, t, tall) => {
    G.mix += ((G.on ? 1 : 0) - G.mix) * (1 - Math.exp(-dt * 3.2)); if (!G.on && G.mix < 0.004) G.mix = 0; if (!G.on) return;
    const I = G.in, l = Math.min(1, Math.hypot(I.x, I.y)), top = I.run ? 13.5 : 7.2, want = l * top;
    G.sp += (want - G.sp) * (1 - Math.exp(-dt * (want > G.sp ? 3.6 : 7)));
    if (l > 0.08) { const dir = G.yaw + Math.atan2(-I.x, I.y); let d = ((dir - G.face + Math.PI * 3) % (Math.PI * 2)) - Math.PI; if (d < -Math.PI) d += Math.PI * 2; G.face += clamp(d * (1 - Math.exp(-dt * 8)), -5.5 * dt, 5.5 * dt); G.slip = Math.abs(d); } else G.slip = 0;
    const v = G.sp * (1 - 0.45 * smooth(0.6, 2.4, G.slip)); p.x = clamp(G.x - Math.sin(G.face) * v * dt, -46, 46); p.z = clamp(G.z - Math.cos(G.face) * v * dt, END - 6.6, 40); push(p, R); push(p, R);
    const real = Math.hypot(p.x - G.x, p.z - G.z) / Math.max(dt, 1e-3); if (real < v * 0.35) G.sp = Math.max(real, G.sp * 0.9); G.x = p.x; G.z = p.z;
    if (I.jump && G.y <= 0.001) { G.vy = 6.6; } I.jump = false; G.vy -= 17 * dt; G.y = Math.max(0, G.y + G.vy * dt); if (!G.y) G.vy = Math.max(0, G.vy);
    // the camera swings behind the lynx by itself when it runs, and follows a drag at any time
    if (t > (G.held || 0) && l > 0.1) { let d = ((G.face - G.yaw + Math.PI * 3) % (Math.PI * 2)) - Math.PI; if (d < -Math.PI) d += Math.PI * 2; if (Math.abs(d) < 2.6) G.yaw += d * (1 - Math.exp(-dt * 1.7 * l)); G.pitch += (0.2 - G.pitch) * (1 - Math.exp(-dt * 1.2)); }
    G.yaw += (G.turnCam || 0) * dt; const far = (tall ? 8.4 : 6.8) + smooth(7, 13, G.sp) * 1.6; let k = 1.6; const sx = Math.sin(G.yaw), sz = Math.cos(G.yaw), cy = Math.cos(G.pitch); for (let q = 1.6; q <= far; q += 0.35) { if (inside(G.x + sx * q * cy, G.z + sz * q * cy, 0.35)) break; k = q; }
    G.dist += (k - G.dist) * (1 - Math.exp(-dt * (k < G.dist ? 14 : 3))); const D = G.dist, gy = ground(G.x, G.z);
    G.cp.set(G.x + sx * D * cy, gy + 1.5 + Math.sin(G.pitch) * D + (far - D) * 0.22, G.z + sz * D * cy); G.ct.set(G.x - sx * 2.2, gy + 1.35 + G.y * 0.4, G.z - sz * 2.2);
    // cores
    let best = -1, bd = 1e9; for (let i = 0; i < N; i++) { if (G.got.has(i)) continue; const d = Math.hypot(spots[i].x - G.x, spots[i].z - G.z); if (d < bd && (spots[i].id !== 'secret' || G.got.size === N - 1)) { bd = d; best = i; } if (d < 1.7) { G.got.add(i); gone[i] = t; if (G.onGet) G.onGet(i, spots[i], G.got.size, N); } } G.next = best; G.nextD = bd; if (best >= 0) { const s = spots[best]; G.bearing = Math.atan2(-(s.x - G.x), -(s.z - G.z)) - G.yaw; }
    place(t);
  };
  place(0); return G;
}
