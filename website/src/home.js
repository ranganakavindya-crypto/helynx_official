/* The company home page: the films, the live service screen, the project rail, the games, the people and the message form. */
import { $, $$, el, about, openProject, openGame, playGame, isDay, onMode } from './ui.js';
import { C, F, G, W } from './data.js';
import { makeSigns } from './signs.js';

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, save = navigator.connection && navigator.connection.saveData, small = matchMedia('(max-width:760px)').matches;
$('#yr').textContent = new Date().getFullYear();
{ const n = $('.nav'), f = () => n.classList.toggle('down', scrollY > 40); addEventListener('scroll', f, { passive: true }); f(); }

/* ---------- films: only the one needed is loaded, and only the one in view plays ---------- */
const films = [[$('#film'), 'lynx'], [$('#cityfilm'), 'city']].map(([v, n]) => ({ v, n, near: false, src: '' }));
const sync = f => { if (!f.near) { f.v.pause(); return; } if (calm || save) return; const s = `${f.n}-${isDay() && f.n !== 'lynx' ? 'day' : 'night'}${small ? '-m' : ''}.mp4`; if (f.src !== s) { const t = f.n === 'lynx' ? f.v.currentTime : 0; f.src = s; f.v.src = s; if (t) f.v.addEventListener('loadedmetadata', () => { f.v.currentTime = t; }, { once: true }); } f.v.play().catch(() => {}); };
{ const io = new IntersectionObserver(l => l.forEach(e => { const f = films.find(q => q.v === e.target); f.near = e.isIntersecting; sync(f); }), { rootMargin: '30% 0px' }); films.forEach(f => io.observe(f.v)); document.addEventListener('visibilitychange', () => films.forEach(f => (document.hidden ? f.v.pause() : sync(f)))); }
onMode.go = async (d, show) => { show(); films.forEach(sync); };

/* ---------- services: one screen shows the chosen one, drawn live ---------- */
{ const list = $$('.s-list>li'), cv = $('#screen'), x = cv.getContext('2d'); let signs = null, cur = 0, was = 0, since = -9, seen = false, touched = 0, on = false;
  const IDS = ['software', 'websites', 'automation', 'networks', 'security', 'cloud', 'games'];
  // real screens of our systems, one after another
  const PICS = { 3: ['network'], 4: ['cctv', 'fingerprint', 'data'] }, pics = {}; const load = i => pics[i] || (pics[i] = PICS[i].map(n => { const m = new Image(); m.src = `work-${n}.webp`; return m; }));
  const shot = (m, k) => { if (!m.complete || !m.naturalWidth) return; const q = 1280 / m.naturalWidth, H = m.naturalHeight * q; x.globalAlpha = k; x.drawImage(m, 0, (860 - H) / 2, 1280, H); x.globalAlpha = 1; };
  const fit = (s, a, b, w, h, k = 1) => { if (!s) return; const c = s.c, q = Math.min(w / c.width, h / c.height), W0 = c.width * q, H0 = c.height * q; x.globalAlpha = k; x.drawImage(c, a + (w - W0) / 2, b + (h - H0) / 2, W0, H0); x.globalAlpha = 1; };
  const live = (l, t) => { for (const s of l) if (s && s.live && t - s.last > s.live) { s.last = t; s.paint(t); } };
  const draw = (id, t) => { const w = 1280, h = 860, g = signs, three = l => { const S = l.map(q => q.at(t)[0]); live(S, t); fit(S[0], 40, 40, 585, 380); fit(S[1], 655, 40, 585, 380); fit(S[2], 40, 440, 585, 380); if (S[3]) fit(S[3], 655, 440, 585, 380); }; x.fillStyle = '#050a08'; x.fillRect(0, 0, w, h);
    if (id === 0) { three(g.soft); x.fillStyle = '#eef6ea'; x.font = '700 58px Saira, sans-serif'; x.fillText('Three branches.', 690, 610); x.fillText('One screen.', 690, 680); }
    else if (id === 2) { three(g.auto); x.fillStyle = '#eef6ea'; x.font = '700 58px Saira, sans-serif'; x.fillText('Done before', 690, 610); x.fillText('you ask.', 690, 680); }
    else if (PICS[id]) { const l = load(id), n = l.length, u = (t - since) / 4.5, a = Math.max(0, Math.floor(u)) % n, f = Math.min(1, Math.max(0, (u % 1 - 0.86) / 0.14)); shot(l[a], 1); if (n > 1 && f) shot(l[(a + 1) % n], f * f * (3 - 2 * f)); }
    else { const s = [0, g.sites, 0, 0, 0, g.cloud, g.play][id].at(t); live(s.slice(0, 2), t); fit(s[0], 20, 20, w - 40, h - 40); if (s[2] > 0 && s[1]) fit(s[1], 20, 20, w - 40, h - 40, s[2]); } };
  const buf = document.createElement('canvas'); buf.width = 1280; buf.height = 860; const bx = buf.getContext('2d');
  const pick = (i, by) => { if (by) touched = performance.now(); if (signs && i !== cur) { bx.drawImage(cv, 0, 0); was = cur; since = performance.now() / 1000; } cur = i; list.forEach((l, k) => { l.classList.toggle('cur', k === i); $('h3 button', l).setAttribute('aria-expanded', k === i); }); };
  list.forEach((l, i) => $('h3 button', l).addEventListener('click', () => pick(i, 1))); pick(0);
  let last = 0; const loop = n => { if (!on) return; requestAnimationFrame(loop); if (n - last < 33 || document.hidden) return; last = n; const t = n / 1000, k = Math.min(1, (t - since) / 0.5), e = 1 - (1 - k) ** 3; draw(cur, t); if (k < 1) { const w = 1280 * e; x.drawImage(buf, w, 0, 1280 - w, 860, w, 0, 1280 - w, 860); x.fillStyle = '#b6ff3a'; x.fillRect(w - 5, 0, 10, 860); } if (calm) on = false; };
  new IntersectionObserver(async l => { const v = l[0].isIntersecting; if (v && !signs) { if (seen) return; seen = true; if (document.fonts) await Promise.race([document.fonts.load('700 40px Saira'), new Promise(r => setTimeout(r, 1500))]); signs = makeSigns({ k: small ? 0.5 : 0.66, work: [], games: G, people: [] }); await signs.logoReady; signs.art(() => {}); } if (v && !on) { on = true; requestAnimationFrame(loop); } else if (!v) on = false; }, { rootMargin: '300px 0px' }).observe(cv);
}

/* ---------- work ---------- */
const kind = $('#b-kind'), why = $('#b-why'), ask = t => { if (!why.value) why.value = t; $('#contact').scrollIntoView(); };
$$('.ask').forEach(b => b.addEventListener('click', () => { kind.value = b.dataset.kind; $('#contact').scrollIntoView(); setTimeout(() => why.focus({ preventScroll: true }), 700); }));
if (W.length) W.slice(0, 16).forEach(w => { const b = el('button', 'job'), m = el('img'); b.type = 'button'; m.src = w.images[0] || ''; m.alt = ''; m.loading = 'lazy'; m.decoding = 'async'; b.append(m, el('b', '', w.name), el('span', '', about(w))); b.addEventListener('click', () => openProject(w, ask)); $('#rail').append(b); }); else $('#work').remove();
{ const r = $('#rail'); if (r) { let d = null; r.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' && e.button === 0) d = { x: e.clientX, s: r.scrollLeft, m: 0 }; }); addEventListener('pointermove', e => { if (!d) return; const q = e.clientX - d.x; if (Math.abs(q) > 6) { d.m = 1; r.style.scrollSnapType = 'none'; r.scrollLeft = d.s - q; } }); addEventListener('pointerup', () => { if (d && d.m) { r.style.scrollSnapType = ''; const k = e => { e.stopPropagation(); e.preventDefault(); }; r.addEventListener('click', k, { capture: true, once: true }); setTimeout(() => r.removeEventListener('click', k, true), 60); } d = null; }); r.addEventListener('dragstart', e => e.preventDefault()); } }

/* ---------- games and people ---------- */
if (G.length) { const g = G[0]; $('#g-name').textContent = g.name; $('#g-about').textContent = g.about; const a = $('#g-art'); a.src = g.wide || g.image; a.alt = `${g.name} artwork`; $('#g-play').addEventListener('click', () => playGame(g)); } else { $('#games').remove(); $$('a[href="games.html"]').forEach(a => a.remove()); }
F.forEach(f => { const l = el('li'); if (f.photo) { const m = el('img'); m.src = f.photo; m.alt = ''; m.loading = 'lazy'; l.append(m); } l.append(el('b', '', f.name || f.role)); if (f.name) l.append(el('i', '', f.role)); l.append(el('span', '', f.about)); $('#people').append(l); }); if (!F.length) $('#team').remove();

/* ---------- messages ---------- */
const say = $('.status'), send = $('#send'), wa = (C.whatsapp || '').replace(/\D/g, '');
const brief = () => { const v = id => $(id).value.trim(); if (!v('#b-why')) { say.textContent = 'Write one line about what you need, and your message is ready.'; why.focus(); return null; } return ['Hello Helynx,', kind.value && `I need: ${kind.value}`, v('#b-why'), v('#b-name') && `Name: ${v('#b-name')}`, v('#b-reach') && `Reach me at: ${v('#b-reach')}`].filter(Boolean).join('\n'); };
const action = (label, plain, fn) => { const b = el('button', plain ? 'btn plain' : 'btn', label); b.type = 'button'; b.addEventListener('click', () => { const t = brief(); if (t) fn(t); }); send.append(b); };
if (wa) action('Send on WhatsApp', 0, t => window.open(`https://wa.me/${wa}?text=${encodeURIComponent(t)}`, '_blank', 'noopener'));
if (C.email) action('Send by email', !!wa, t => { location.href = `mailto:${C.email}?subject=${encodeURIComponent('Project enquiry')}&body=${encodeURIComponent(t)}`; say.textContent = `Your email app should open. If it doesn’t, write to ${C.email}.`; });
action('Copy message', !!(wa || C.email), async t => { try { await navigator.clipboard.writeText(t); say.textContent = 'Message copied.'; } catch { say.textContent = t; } });
$('#brief').addEventListener('submit', e => e.preventDefault());
const row = (t, x, h) => { if (!x) return; const d = el('div'), dd = el('dd'); if (h) { const a = el('a', '', x); a.href = h; dd.append(a); } else dd.textContent = x; d.append(el('dt', '', t), dd); $('#details').append(d); };
row('Phone', C.phone, 'tel:' + (C.phone || '').replace(/[^+\d]/g, '')); row('Email', C.email, 'mailto:' + C.email); row('Address', C.address); (C.social || []).forEach(s => row(s.label, s.url.replace(/^https?:\/\/(www\.)?/, ''), s.url));
{ const like = new URLSearchParams(location.search).get('like'); if (like === 'game') kind.value = 'Game development'; else if (like) why.value = `Something like your “${like.slice(0, 80)}”.`; }
