// iOS memperbesar layar saat mengetik di tulisan kecil. Ini mencegahnya; cubit untuk memperbesar tetap bisa.
if (/iP(hone|ad|od)/.test(navigator.userAgent)) document.querySelector('meta[name=viewport]').content += ',maximum-scale=1';
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const main = $('#main'), rail = $('#rail'), clone = o => o === undefined ? undefined : JSON.parse(JSON.stringify(o));
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const tglId = s => { const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(s || ''); return m ? new Date(+m[1], m[2] - 1, +m[3]).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) : ''; };
const nama = v => { const [s, a] = v.split(':'); return `${SURAT[s - 1][0]}: ${a}`; };
const eid = v => 'e-' + v.replace(':', '-');
const sah = (s, a) => s >= 1 && s <= 114 && a >= 1 && a <= SURAT[s - 1][2];
const geser = (v, n) => { let [s, a] = v.split(':').map(Number); a += n; if (a < 1) { s = s > 1 ? s - 1 : 114; a = SURAT[s - 1][2]; } else if (a > SURAT[s - 1][2]) { s = s < 114 ? s + 1 : 1; a = 1; } return s + ':' + a; };

/* ---------- penyimpanan ---------- */
const docs = new Map(), dirty = new Set(), baru = new Map(); // baru: id yang barusan ditulis, supaya snapshot lama tidak menimpanya
const segar = id => Date.now() - (baru.get(id) || 0) < 15000;
let ready = false, col = null, lokal = false, saving = false, timer = 0, pulih = null, inflight = '';
const LS = 'jurnal-quran-1';
function status(t, bad) { const e = $('#state'); e.textContent = t; e.classList.toggle('bad', !!bad); }
// Versi mandiri (awan.js) mengisi teks status sendiri, misalnya saat offline.
const teksAman = () => window.claude?.teksStatus?.() || (lokal ? 'Tersimpan di browser ini' : 'Tersimpan');
addEventListener('status-awan', () => { if (ready && !dirty.size && !saving) status(teksAman()); });
function simpanNanti(ms = 800) { clearTimeout(timer); timer = setTimeout(kirim, ms); }
async function kirim() {
  if (saving || !ready || !dirty.size) return;
  saving = true; status('Menyimpan…');
  try {
    if (lokal) { localStorage.setItem(LS, JSON.stringify([...docs])); dirty.clear(); }
    else for (const id of [...dirty]) {
      inflight = id; dirty.delete(id);
      try { const d = docs.get(id); await (d ? col.doc(id).set(clone(d)) : col.doc(id).delete()); }
      catch (e) { dirty.add(id); throw e; }
      inflight = ''; baru.set(id, Date.now());
    }
    status(teksAman());
  } catch (e) {
    const tetap = ['quota_exceeded', 'invalid_argument', 'revoked', 'not_granted'].includes(e?.code);
    status(tetap ? 'Belum tersimpan. Salin tulisanmu, lalu muat ulang halaman.' : 'Belum tersimpan, mencoba lagi…', true);
    if (!tetap) simpanNanti(5000);
    saving = false; inflight = ''; return;
  }
  saving = false; if (dirty.size) simpanNanti(300);
}
const P = () => docs.get('profil') || {};
const undoS = {}, redoS = {}; let lastK = '', lastT = 0;
function ubah(id, fn, k = '') {
  if (!ready) return false;
  const lama = clone(docs.get(id)), d = clone(lama) || {};
  if (!lama && id !== 'profil') { const [, s, a] = id.split('-'); Object.assign(d, { s: +s, a: +a, d: iso(new Date()) }); }
  fn(d); d.up = Date.now();
  if (JSON.stringify(d).length > 180000) { tip('Halaman ini sudah penuh. Hapus sebagian coretan dulu, ya.'); return false; }
  const kk = id + k;
  if (!k || kk !== lastK || Date.now() - lastT > 1200) { (undoS[id] ||= []).push(lama); if (undoS[id].length > 60) undoS[id].shift(); }
  redoS[id] = []; lastK = kk; lastT = Date.now();
  docs.set(id, d); dirty.add(id); status('Menyimpan…'); simpanNanti(); tombolUndo(); return true;
}
function balik(dari, ke) {
  const id = cur.id; if (!dari[id]?.length) return;
  (ke[id] ||= []).push(clone(docs.get(id)));
  const d = dari[id].pop(); lastK = '';
  if (d) { d.up = Date.now(); docs.set(id, d); } else docs.delete(id);
  dirty.add(id); simpanNanti(); gambar(); tombolUndo();
}
function tombolUndo() { const u = $('#t-undo'), r = $('#t-redo'); if (u) { u.disabled = !undoS[cur.id]?.length; r.disabled = !redoS[cur.id]?.length; } }
function siap() { if (pulih) { for (const [id, d] of pulih) { d ? docs.set(id, d) : docs.delete(id); dirty.add(id); } pulih = null; simpanNanti(); } ready = true; status(teksAman()); rute(); }
async function sambung() {
  const mulaiLokal = () => { lokal = true; try { for (const [k, v] of JSON.parse(localStorage.getItem(LS) || '[]')) docs.set(k, v); } catch {} siap(); };
  if (!window.claude?.use) return mulaiLokal();
  const lambat = setTimeout(() => status('Penyimpanan belum terjangkau, masih mencoba…', true), 10000);
  let db, uid;
  try { const [a, u] = await Promise.all([claude.use('db'), claude.use('user')]); db = a; uid = await u?.id(); } catch {}
  if (!db || !uid) { clearTimeout(lambat); return mulaiLokal(); }
  col = db.collection('data/users/' + uid);
  col.onSnapshot(snap => {
    if (snap.metadata.fromCache) return;
    clearTimeout(lambat);
    const ada = new Set(); let berubah = false;
    for (const s of snap.docs) {
      ada.add(s.id); const d = s.data();
      if (dirty.has(s.id) || inflight === s.id || snap.metadata.hasPendingWrites) continue;
      const l = docs.get(s.id); if (l ? (d.up || 0) > (l.up || 0) : !segar(s.id)) { docs.set(s.id, clone(d)); if (!cur.id || s.id === cur.id || s.id === 'profil') berubah = true; }
    }
    if (!snap.metadata.hasPendingWrites) for (const id of [...docs.keys()]) if (!ada.has(id) && !dirty.has(id) && inflight !== id && !segar(id)) { docs.delete(id); if (!cur.id || id === cur.id) berubah = true; }
    if (!ready) siap(); else if (berubah && !document.activeElement?.closest('[contenteditable],input,select') && !gerak) gambar();
  }, () => { clearTimeout(lambat); status('Penyimpanan terputus. Muat ulang halaman untuk menyambung lagi.', true); });
}
addEventListener('visibilitychange', () => { if (document.hidden) kirim(); });

/* ---------- teks dengan stabilo: {t: teks, m: [[awal, akhir, "p u"]]} ---------- */
let cur = { id: 'profil', def: {} }, gerak = false;
function isi(f) { const v = (docs.get(cur.id) || {})[f], d = cur.def[f]; if (v && cur.ro?.includes(f)) return { t: d || '', m: v.m || [] }; return v || { t: d || '', m: [] }; }
function tulis(el, { t, m }) {
  const f = document.createDocumentFragment(); let p = 0;
  for (const [a, b, c] of m || []) { if (a > p) f.append(t.slice(p, a)); const k = document.createElement('mark'); k.className = c; k.textContent = t.slice(a, b); f.append(k); p = b; }
  if (p < t.length) f.append(t.slice(p));
  if (t.endsWith('\n')) { const b = document.createElement('br'); b.dataset.x = 1; f.append(b); }
  el.replaceChildren(f);
}
function baca(el) {
  let t = ''; const m = [];
  const jalan = (n, c) => { for (const k of n.childNodes) {
    if (k.nodeType === 3) { if (k.data) { if (c) { const l = m.at(-1); l && l[1] === t.length && l[2] === c ? l[1] += k.data.length : m.push([t.length, t.length + k.data.length, c]); } t += k.data; } }
    else if (k.nodeName === 'BR') { if (!k.dataset.x && !(k === el.lastChild && !k.previousSibling)) t += '\n'; }
    else { if (/^(DIV|P)$/.test(k.nodeName) && t && !t.endsWith('\n')) t += '\n'; jalan(k, k.nodeName === 'MARK' ? k.className : c); }
  } };
  jalan(el, ''); return { t, m };
}
function posisi(el, node, off) { const r = document.createRange(); r.selectNodeContents(el); r.setEnd(node, off); const d = document.createElement('div'); d.append(r.cloneContents()); return baca(d).t.length; }
function pilihan() {
  const s = getSelection(); if (!s.rangeCount) return null;
  const r = s.getRangeAt(0), el = (r.startContainer.nodeType === 1 ? r.startContainer : r.startContainer.parentElement)?.closest('.rich'); if (!el) return null;
  const a = posisi(el, r.startContainer, r.startOffset), b = el.contains(r.endContainer) ? posisi(el, r.endContainer, r.endOffset) : baca(el).t.length;
  return { el, a, b };
}
function kursor(el, p) {
  const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), r = document.createRange(); let n, s = 0;
  r.selectNodeContents(el); r.collapse(false);
  while ((n = w.nextNode())) { if (s + n.length >= p) { r.setStart(n, p - s); r.collapse(true); break; } s += n.length; }
  const g = getSelection(); g.removeAllRanges(); g.addRange(r);
}
const simpanF = (f, v, k) => ubah(cur.id, d => { if (cur.ro?.includes(f)) v.m.length ? d[f] = { m: v.m } : delete d[f]; else if (v.t === (cur.def[f] || '') && !v.m.length) delete d[f]; else d[f] = v; }, k);
function sisip(teks) {
  const s = pilihan(); if (!s || !s.el.isContentEditable) return;
  const v = baca(s.el), n = teks.length - (s.b - s.a);
  const m = v.m.map(([a, b, c]) => [a >= s.b ? a + n : Math.min(a, s.a), b >= s.b ? b + n : Math.min(b, s.a), c]).filter(x => x[1] > x[0]);
  const w = { t: v.t.slice(0, s.a) + teks + v.t.slice(s.b), m };
  tulis(s.el, w); kursor(s.el, s.a + teks.length); simpanF(s.el.dataset.f, w);
}
function stabilo(c, s = pilihan()) {
  if (!s || s.a === s.b) return false;
  const v = baca(s.el), hl = Array(v.t.length).fill(''), un = Array(v.t.length).fill('');
  for (const [a, b, k] of v.m) for (let i = a; i < b; i++) for (const x of k.split(' ')) x === 'u' ? un[i] = 'u' : hl[i] = x;
  let semua = true; for (let i = s.a; i < s.b; i++) if ((c === 'u' ? un : hl)[i] !== c) semua = false;
  for (let i = s.a; i < s.b; i++) if (c === 'x') hl[i] = un[i] = ''; else (c === 'u' ? un : hl)[i] = semua ? '' : c;
  const m = []; for (let i = 0; i < v.t.length; i++) { const k = [hl[i], un[i]].filter(Boolean).join(' '); if (!k) continue; const l = m.at(-1); l && l[1] === i && l[2] === k ? l[1]++ : m.push([i, i + 1, k]); }
  const w = { t: v.t, m }; if (!simpanF(s.el.dataset.f, w)) return false;
  tulis(s.el, w); getSelection().removeAllRanges(); return true;
}
main.addEventListener('input', e => { const f = e.target.dataset?.f; if (f && e.target.isContentEditable) simpanF(f, baca(e.target), f); });
main.addEventListener('beforeinput', e => {
  if (!e.target.isContentEditable) return;
  if (/^insert(Paragraph|LineBreak)$/.test(e.inputType) && e.cancelable) { e.preventDefault(); sisip('\n'); }
  if (/^format/.test(e.inputType)) e.preventDefault();
  if (/^history/.test(e.inputType) && e.cancelable) { e.preventDefault(); e.inputType === 'historyUndo' ? balik(undoS, redoS) : balik(redoS, undoS); }
});
main.addEventListener('paste', e => { if (e.target.closest?.('[contenteditable]')) { e.preventDefault(); sisip(e.clipboardData.getData('text/plain').replace(/\r\n?/g, '\n')); } });
main.addEventListener('drop', e => { if (e.target.closest?.('[contenteditable]')) e.preventDefault(); });
addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && !e.altKey && /^[zy]$/i.test(e.key) && !/^(INPUT|SELECT)$/.test(e.target.nodeName)) { e.preventDefault(); e.shiftKey || /y/i.test(e.key) ? balik(redoS, undoS) : balik(undoS, redoS); }
  if (e.key === 'Escape') { alat = 'ketik'; pilihStk(-1); railBuat(); }
});

/* ---------- bilah alat ---------- */
let alat = 'ketik', tinta = '#0c4a38';
const WARNA = [['p', '#ff9d9d', 'merah muda'], ['v', '#c1adff', 'ungu'], ['y', '#ffe649', 'kuning'], ['g', '#9fd39a', 'hijau'], ['b', '#93bdf5', 'biru']];
function railBuat() {
  const y = rail.scrollTop, x = rail.scrollLeft, b = (id, k, label, isi) => `<button id="${id}" data-t="${k}" aria-pressed="${alat === k}" aria-label="${label}" title="${label}">${isi}</button>`;
  rail.innerHTML = `<button id="t-undo" aria-label="Urungkan" title="Urungkan">${G.undo}</button><button id="t-redo" aria-label="Ulangi" title="Ulangi">${G.redo}</button><hr>`
    + b('t-ketik', 'ketik', 'Ketik', G.type) + b('t-pena', 'pena', 'Tulis tangan', G.pen)
    + (alat === 'pena' ? [['#0c4a38', 'hijau'], ['#c04a72', 'pink'], ['#7b1f35', 'marun'], ['#1b1b1f', 'hitam']].map(([c, n]) => `<button data-ink="${c}" aria-pressed="${tinta === c}" aria-label="Tinta ${n}"><i class="dot" style="background:${c}"></i></button>`).join('') : '')
    + b('t-hapus', 'hapus', 'Hapus coretan', G.er) + '<hr>'
    + WARNA.map(([k, c, n]) => b('t-m' + k, 'm:' + k, 'Stabilo ' + n, `<i style="background:${c}"></i>`)).join('') + b('t-mu', 'm:u', 'Garis bawah', G.line) + b('t-mx', 'm:x', 'Hapus stabilo', G.clear) + '<hr>'
    + Object.keys(NAMA).map(k => `<button data-s="${k}" aria-label="Stiker ${NAMA[k]}" title="Stiker ${NAMA[k]}">${EMO[k] ? `<span class="em">${EMO[k]}</span>` : KAL[k] ? `<span class="ar">${KAL[k]}</span>` : G[k]()}</button>`).join('');
  rail.scrollTop = y; rail.scrollLeft = x; rail.hidden = cur.id === '';
  document.body.classList.toggle('draw', alat === 'pena' || alat === 'hapus');
  // Saat mode pena, kotak tidak bisa diketik supaya Scribble di iPad tidak mengubah coretan menjadi teks.
  const gores = alat === 'pena' || alat === 'hapus'; if (ready) for (const el of $$('.note .rich', main)) { const m = gores ? 'false' : 'true'; if (el.getAttribute('contenteditable') !== m) el.setAttribute('contenteditable', m); }
  tombolUndo();
}
let selAkhir = null, selT = 0;
rail.addEventListener('mousedown', e => e.preventDefault());
rail.addEventListener('pointerdown', () => { const s = pilihan(); selAkhir = s && s.a !== s.b ? s : null; selT = Date.now(); });
rail.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.id === 't-undo') return balik(undoS, redoS);
  if (b.id === 't-redo') return balik(redoS, undoS);
  if (b.dataset.ink) { tinta = b.dataset.ink; return railBuat(); }
  if (b.dataset.s) return tambahStk(b.dataset.s);
  const t = b.dataset.t;
  if (t[1] === ':') { const s = pilihan(), k = s && s.a !== s.b ? s : Date.now() - selT < 1500 ? selAkhir : null; if (k?.el.isConnected && stabilo(t.slice(2), k)) return; }
  alat = alat === t ? 'ketik' : t; pilihStk(-1);
  if (alat[1] === ':') tip(alat === 'm:x' ? 'Pilih teks yang stabilonya ingin dihapus.' : 'Pilih teks untuk memberi tanda.');
  if (alat === 'pena') tip('Tulis langsung di kotak isian dengan pencil atau jari. Ketuk T untuk mengetik.');
  railBuat();
});
main.addEventListener('pointerup', e => { if (alat[1] === ':' && e.pointerType !== 'touch') setTimeout(() => stabilo(alat.slice(2)), 0); });
let selTmr = 0;
document.addEventListener('selectionchange', () => { if (alat[1] !== ':' || !matchMedia('(pointer:coarse)').matches) return; clearTimeout(selTmr); selTmr = setTimeout(() => alat[1] === ':' && stabilo(alat.slice(2)), 700); });

/* ---------- tulisan tangan ---------- */
const kurva = p => { const a = p.split(' ').map(q => q.split(',').map(Number)); if (a.length < 3) return `M${a[0]}L${a.at(-1).map(v => v + .1)}`; let d = 'M' + a[0]; for (let i = 1; i < a.length - 1; i++) d += `Q${a[i]} ${(a[i][0] + a[i + 1][0]) / 2},${(a[i][1] + a[i + 1][1]) / 2}`; return d + 'L' + a.at(-1); };
const NS = 'http://www.w3.org/2000/svg';
function garis(svg, s) { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', kurva(s.p)); p.setAttribute('stroke', /^#[0-9a-f]{6}$/i.test(s.c) ? s.c : '#0c4a38'); p.setAttribute('stroke-width', +s.w || 4); svg.append(p); return p; }
const coretan = f => (docs.get(cur.id)?.ink || {})[f] || [];
function gbrInk(svg) { svg.replaceChildren(); for (const s of coretan(svg.dataset.k)) garis(svg, s); }
let str = null, adaPen = false; // begitu pencil dipakai, sentuhan jari dan telapak di kotak diabaikan
for (const n of ['touchstart', 'touchmove']) main.addEventListener(n, e => { if (e.target.closest?.('.ink') && document.body.classList.contains('draw') && e.cancelable) e.preventDefault(); }, { passive: false });
main.addEventListener('pointerdown', e => {
  const svg = e.target.closest?.('.ink'); if (!svg || !ready || (alat !== 'pena' && alat !== 'hapus') || e.button) return;
  e.preventDefault();
  if (e.pointerType === 'pen') { adaPen = true; if (str && str.tipe !== 'pen') { gbrInk(str.svg); str = null; } }
  if (str || (adaPen && e.pointerType === 'touch')) return;
  svg.setPointerCapture(e.pointerId); gerak = true; document.activeElement?.blur?.();
  const r = svg.getBoundingClientRect(), k = 1000 / r.width;
  str = { id: e.pointerId, tipe: e.pointerType, svg, r, k, pts: [], el: null, hapus: new Set() }; titik(e);
});
function titik(e) {
  const { r, k, svg, pts } = str;
  for (const q of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) {
    const x = Math.round((q.clientX - r.left) * k), y = Math.round((q.clientY - svg.getBoundingClientRect().top) * k);
    if (alat === 'hapus') { coretan(svg.dataset.k).forEach((s, i) => { if (!str.hapus.has(i) && s.p.split(' ').some(p => { const [a, b] = p.split(','); return Math.hypot(a - x, b - y) < 24; })) { str.hapus.add(i); if (svg.children[i]) svg.children[i].style.opacity = .15; } }); continue; }
    const l = pts.at(-1); if (l && Math.hypot(l[0] - x, l[1] - y) < 4) continue; pts.push([x, y]);
  }
  if (alat === 'pena' && pts.length) { str.el?.remove(); str.el = garis(svg, { p: pts.map(p => p.join()).join(' '), c: tinta, w: Math.round(2.4 * k * 10) / 10 }); }
}
main.addEventListener('pointermove', e => { if (str && e.pointerId === str.id) titik(e); });
const akhir = e => {
  if (!str || e.pointerId !== str.id) return;
  const s = str, f = s.svg.dataset.k; str = null; gerak = false;
  if (s.hapus.size) ubah(cur.id, d => { d.ink[f] = d.ink[f].filter((_, i) => !s.hapus.has(i)); });
  else if (s.pts.length) ubah(cur.id, d => { ((d.ink ||= {})[f] ||= []).push({ c: tinta, w: Math.round(2.4 * s.k * 10) / 10, p: s.pts.map(p => p.join()).join(' ') }); });
  gbrInk(s.svg); tata();
};
main.addEventListener('pointerup', akhir); main.addEventListener('pointercancel', akhir);

/* ---------- stiker ---------- */
let stkSel = -1;
const stikers = () => docs.get(cur.id)?.st || [];
function gbrStk() {
  $$('.stk,#sbar', main).forEach(x => x.remove());
  stikers().forEach((s, i) => { const sec = $(`[data-sec="${CSS.escape(s.q)}"]`, main), g = gbrStiker(s.k); if (!sec || !g) return; const b = document.createElement('button'); b.className = 'stk' + (i === stkSel ? ' sel' : ''); b.dataset.i = i; b.setAttribute('aria-label', 'Stiker ' + NAMA[s.k] + ', geser dengan tombol panah'); b.innerHTML = g; sec.append(b); });
  tata();
}
function tata() {
  for (const b of $$('.stk', main)) { const s = stikers()[b.dataset.i]; if (!s) continue; const sec = b.parentElement, w = Math.max(16, s.w * sec.clientWidth); b.style.left = s.x * 100 + '%'; b.style.top = s.y * 100 + '%'; if (EMO[s.k]) b.style.fontSize = w * .8 + 'px'; else if (KAL[s.k]) b.style.fontSize = w * .5 + 'px'; else b.style.width = w + 'px'; }
  for (const g of $$('.ink', main)) { const w = g.parentElement.clientWidth, el = g.previousElementSibling; if (!w) continue; let my = 0; for (const s of coretan(g.dataset.k)) for (const p of s.p.split(' ')) my = Math.max(my, +p.split(',')[1]); el.style.minHeight = my ? `max(${Math.ceil(my * w / 1000 + 20)}px,${el.dataset.mh})` : ''; g.setAttribute('viewBox', `0 0 1000 ${Math.max(1, g.parentElement.clientHeight * 1000 / w)}`); }
  const b = $('.stk.sel', main), bar = $('#sbar'); if (b && bar) { const sec = b.parentElement, c = b.offsetLeft, lim = sec.clientWidth; bar.style.left = Math.min(Math.max(c, 76), lim - 76) + 'px'; bar.style.top = b.offsetTop + b.offsetHeight / 2 + 12 + 'px'; }
}
function pilihStk(i) {
  stkSel = i; $('#sbar')?.remove(); $$('.stk', main).forEach(b => b.classList.toggle('sel', +b.dataset.i === i));
  const b = $('.stk.sel', main); if (!b) return;
  const bar = document.createElement('div'); bar.id = 'sbar'; bar.innerHTML = '<button data-a="kecil" aria-label="Perkecil stiker">−</button><button data-a="besar" aria-label="Perbesar stiker">+</button><button data-a="buang" aria-label="Hapus stiker">✕</button>'; b.parentElement.append(bar); tata();
}
function tambahStk(k) {
  if (!ready) return; alat = 'ketik'; railBuat();
  const r = main.getBoundingClientRect(), cy = r.top + r.height / 2, secs = $$('[data-sec]', main); if (!secs.length) return;
  const jarak = s => { const q = s.getBoundingClientRect(); return cy >= q.top && cy <= q.bottom ? 0 : Math.min(Math.abs(cy - q.top), Math.abs(cy - q.bottom)); };
  const sec = secs.sort((a, b) => jarak(a) - jarak(b))[0], q = sec.getBoundingClientRect();
  ubah(cur.id, d => (d.st ||= []).push({ k, q: sec.dataset.sec, x: .78, y: Math.min(.9, Math.max(.1, (cy - q.top) / q.height)), w: Math.min(.4, (KAL[k] ? 72 : 78) / q.width) }));
  gbrStk(); pilihStk(stikers().length - 1);
}
const buangStk = i => { ubah(cur.id, d => d.st.splice(i, 1)); stkSel = -1; gbrStk(); };
let sd = null;
main.addEventListener('pointerdown', e => {
  const b = e.target.closest?.('.stk'); if (!b) { if (stkSel >= 0 && !e.target.closest?.('#sbar')) pilihStk(-1); return; }
  e.preventDefault(); b.focus({ preventScroll: true }); pilihStk(+b.dataset.i); b.setPointerCapture(e.pointerId); gerak = true; sd = { b, i: +b.dataset.i, x: e.clientX, y: e.clientY, m: false };
});
main.addEventListener('pointermove', e => { if (!sd) return; const dx = e.clientX - sd.x, dy = e.clientY - sd.y; if (Math.hypot(dx, dy) > 4) sd.m = true; if (sd.m) { sd.b.style.translate = `${dx}px ${dy}px`; const s = $('#sbar'); if (s) s.hidden = true; } });
const lepas = e => {
  if (!sd) return; const { b, i, m } = sd; sd = null; gerak = false; if (!m) return;
  const r = b.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  const sec = document.elementsFromPoint(cx, cy).map(x => x.closest('[data-sec]')).find(x => x && x !== b.parentElement && !b.contains(x)) || b.parentElement;
  const dalam = q => cx >= q.left && cx <= q.right && cy >= q.top && cy <= q.bottom, asal = b.parentElement;
  const t = dalam(asal.getBoundingClientRect()) ? asal : sec, q = t.getBoundingClientRect(), skala = asal.clientWidth / t.clientWidth;
  ubah(cur.id, d => { const s = d.st[i]; s.q = t.dataset.sec; s.x = +((cx - q.left) / q.width).toFixed(4); s.y = +((cy - q.top) / q.height).toFixed(4); s.w = +(s.w * skala).toFixed(4); });
  gbrStk(); pilihStk(i);
};
main.addEventListener('pointerup', lepas); main.addEventListener('pointercancel', lepas);
main.addEventListener('keydown', e => {
  const b = e.target.closest?.('.stk'); if (!b) return; const i = +b.dataset.i, g = { ArrowLeft: [-.02, 0], ArrowRight: [.02, 0], ArrowUp: [0, -.02], ArrowDown: [0, .02] }[e.key];
  if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); buangStk(i); }
  else if (g) { e.preventDefault(); ubah(cur.id, d => { d.st[i].x += g[0]; d.st[i].y += g[1]; }, 'st' + i); pilihStk(i); tata(); }
  else if (e.key === 'Enter') pilihStk(i);
});

/* ---------- memilih ayat ---------- */
const kosongkah = v => { const d = docs.get(eid(v)); return !d; };
const dipakai = () => new Set(Object.values(P().days || {}).map(d => d.v));
function acak() {
  const p = P(), src = p.src || 'pilihan', sudah = dipakai();
  let kolam;
  if (src === 'pilihan') kolam = PILIHAN.map(x => x[0] + ':' + x[1]);
  else if (src === 'surat') kolam = Array.from({ length: SURAT[(p.ns || 1) - 1][2] }, (_, i) => (p.ns || 1) + ':' + (i + 1));
  else kolam = SURAT.flatMap((s, i) => Array.from({ length: s[2] }, (_, j) => (i + 1) + ':' + (j + 1)));
  const baru = kolam.filter(v => !sudah.has(v) && kosongkah(v) && v !== cur.v), k = baru.length ? baru : kolam;
  return k[Math.floor(Math.random() * k.length)];
}
function setHari(n, v) { ubah('profil', d => { (d.days ||= {})[n] = { v, done: 0 }; if (d.mode === 'urut') [d.ns, d.na] = geser(v, 1).split(':').map(Number); }); }
function pakai(v) {
  if (!ready) return;
  const lama = cur.v, n = cur.hari;
  if (n) { const sel = P().days[n]?.done; setHari(n, v); gambar(); if (!kosongkah(lama)) tip(`Catatan ${nama(lama)} tetap ada di Catatanku.`, 'Kembalikan', () => { ubah('profil', d => { d.days[n] = { v: lama, done: sel || 0 }; }); if (cur.hari === n) gambar(); }); }
  else location.hash = 'qs-' + v.replace(':', '-');
}
function putar(b) {
  const v = acak(), h = $('.verse h2', main), diam = matchMedia('(prefers-reduced-motion:reduce)').matches; b.disabled = true;
  if (diam || !h) return pakai(v);
  const s = $('.sheet', main); main.scrollTo({ top: 0 }); s.classList.add('spin');
  const t = setInterval(() => { const x = 1 + Math.floor(Math.random() * 114); h.textContent = SURAT[x - 1][0]; }, 70);
  setTimeout(() => { clearInterval(t); h.textContent = 'Surah ' + nama(cur.v); if (s.isConnected) pakai(v); }, 720);
}
const opsiSurat = s => SURAT.map((x, i) => `<option value="${i + 1}"${i + 1 === s ? ' selected' : ''}>${i + 1}. ${esc(x[0])}</option>`).join('');
const opsiSrc = s => [['pilihan', '30 ayat pilihan'], ['semua', "Seluruh Al-Qur'an"], ['surat', 'Satu surat']].map(([k, n]) => `<option value="${k}"${k === s ? ' selected' : ''}>${n}</option>`).join('');
const seg = m => `<div class="seg" role="group" aria-label="Cara memilih ayat"><button data-mode="acak" aria-pressed="${m !== 'urut'}">Ayat acak</button><button data-mode="urut" aria-pressed="${m === 'urut'}">Urut surat</button></div>`;

/* ---------- halaman ---------- */
const cache = {};
const berkas = p => cache[p] ||= fetch('data/' + p + '.json').then(r => { if (!r.ok) throw r.status; return r.json(); }).catch(e => { delete cache[p]; throw e; });
const muat = async (k, s, a) => (await berkas(k + PAKET[k][s - 1])).find(r => r[0] === +s && r[1] === +a).slice(2);
const rich = (f, cls = '', ph = '', label = '', ro) => `<div class="rich ${cls}" data-f="${f}" data-ph="${esc(ph)}"${ro ? '' : ` ${ready ? 'contenteditable="true"' : ''} role="textbox" aria-multiline="true" aria-label="${esc(label)}" spellcheck="false"`}></div>`;
const note = (f, cls, ph, label, mh) => `<div class="note">${rich(f, 'hand ' + cls, ph, label).replace('<div ', `<div data-mh="${mh}" `)}<svg class="ink" data-k="${f}" aria-hidden="true"></svg></div>`;
const tgl = (f, label, val) => `<label>${label}<input type="date" id="d-${f}" data-d="${f}" value="${esc(val || '')}"${ready ? '' : ' disabled'}></label>`;
const isiSemua = () => { for (const el of $$('.rich', main)) tulis(el, isi(el.dataset.f)); $$('.ink', main).forEach(gbrInk); gbrStk(); $$('[data-sec]', main).forEach(s => ro.observe(s)); };
const ro = new ResizeObserver(() => tata());
new ResizeObserver(() => document.documentElement.style.setProperty('--atas', $('#top').offsetHeight + 'px')).observe($('#top'));
let rutK = '', tok = 0;

function halTracker() {
  const p = P(), days = p.days || {}; cur = { id: 'profil', def: {} };
  let kini = 1; while (kini < 30 && days[kini]?.done) kini++;
  const refl = (f, j, t) => `<section data-sec="${f}"><h2>${j}</h2><p>${t}</p>${note(f, 'box', '', j, '62px')}</section>`;
  main.innerHTML = `<div class="sheet track"><div class="deco pita">${G.pita()}</div><div class="deco buket">${G.buket()}</div>
  <section data-sec="atas"><h1>Tantangan 30 Hari<br>Tadabbur Al-Qur'an</h1>
  <p>Kamu tidak harus mengerjakannya secara berurutan. Jika melewatkan satu hari, kamu tidak perlu mengulang dari awal. Cukup lanjutkan hingga seluruh 30 bagian terisi.</p>
  <div class="meta">${tgl('start', 'Mulai', p.start)}${tgl('end', 'Selesai', p.end)}</div></section>
  <section data-sec="need"><h2>Satu hal yang paling dibutuhkan hatiku dari Allah selama 30 hari ini:</h2>${note('need', 'box', 'Ketuk untuk menulis', 'Yang paling dibutuhkan hatiku', '62px')}</section>
  <section data-sec="grid"><h2>Pelacak jurnal</h2><div class="grid">${Array.from({ length: 30 }, (_, i) => { const n = i + 1, d = days[n]; return `<a href="#h-${n}" class="${d?.done ? 'done' : ''}${n === kini && !d?.done ? ' now' : ''}" aria-label="Hari ${n}${d ? ', ' + esc(nama(d.v)) : ''}${d?.done ? ', selesai' : ''}"><span class="bg">${G.bunga}<b>${n}</b></span>${d ? `<small>${esc(d.v)}</small>` : ''}</a>`; }).join('')}</div>
  <div class="how"><span>Ayat untuk hari baru:</span>${seg(p.mode)}${p.mode === 'urut' ? `<span>mulai dari</span><select id="h-s" data-ns aria-label="Surat">${opsiSurat(p.ns || 1)}</select><input id="h-a" data-na type="number" min="1" max="${SURAT[(p.ns || 1) - 1][2]}" value="${+p.na || 1}" aria-label="Ayat">` : `<select id="h-src" data-src aria-label="Sumber ayat">${opsiSrc(p.src)}</select>${p.src === 'surat' ? `<select id="h-s" data-ns aria-label="Surat">${opsiSurat(p.ns || 1)}</select>` : ''}`}</div>
  <a class="btn wine" href="#h-${kini}">Buka hari ke-${kini}</a></section>
  ${refl('r10', '★ Hari ke-10: Titik awal (membangun ketenangan)', 'Ayat atau surah mana yang paling menggambarkan keadaan dan persoalanku selama 10 hari pertama?')}
  ${refl('r20', '★ Hari ke-20: Kesadaran diri', 'Perubahan kecil apa yang mulai kusadari dalam caraku menghadapi tekanan atau menyikapi nikmat sehari-hari?')}
  ${refl('r30', '🏆 Hari ke-30: Penyelesaian', 'Hal sederhana tetapi bermakna apa yang ingin kulakukan sebagai rasa syukur kepada Allah karena telah menyelesaikan perjalanan ini?')}
  </div>`;
  isiSemua();
}
async function halAyat(v, hari, k) {
  const [s, a] = v.split(':').map(Number); let q;
  if (cur.v !== v) main.querySelector('.sheet') || (main.innerHTML = '<p class="wait">Membuka ayat…</p>');
  try { q = await muat('q', s, a); } catch { if (k === tok) { main.innerHTML = '<p class="wait">Ayat belum bisa dimuat. <button class="btn" id="ulang">Coba lagi</button></p>'; } return; }
  if (k !== tok) return;
  const pil = PILIHAN.find(x => x[0] === s && x[1] === a), no = s * 7 + a, p = P(), e = docs.get(eid(v)) || {};
  cur = { id: eid(v), v, hari, ro: ['tr', 'lg'], def: { th: pil?.[2] || 'Tadabbur', ti: pil?.[3] || `${SURAT[s - 1][0]} ayat ${a}`, les: q[2], tr: q[1], q: pil?.[4] || TANYA[no % TANYA.length], qt: 'Apa hal yang paling membekas dari pelajaran ini? Pertanyaan, pengalaman pribadi, atau sudut pandang baru apa yang muncul dalam pikiranku?', step: pil?.[5] || LANGKAH[no % LANGKAH.length] } };
  const dn = hari && p.days?.[hari]?.done, punya = Object.entries(p.days || {}).find(([, d]) => d.v === v)?.[0];
  let next = 1; while (next <= 30 && p.days?.[next]) next++;
  const urut = p.mode === 'urut', dis = ready ? '' : ' disabled';
  main.innerHTML = `<div id="pick">${seg(p.mode)}${urut ? `<button class="btn line" data-g="-1" aria-label="Ayat sebelumnya"${dis}>‹</button><select id="p-s" aria-label="Surat"${dis}>${opsiSurat(s)}</select><input id="p-a" type="number" inputmode="numeric" min="1" max="${SURAT[s - 1][2]}" value="${a}" aria-label="Nomor ayat"${dis}><button class="btn" data-g="1"${dis}>Ayat berikutnya ›</button>`
    : `<button class="btn" id="putar"${dis}><span style="width:22px;display:grid">${G.spin}</span>Putar ayat</button><select id="p-src" data-src aria-label="Sumber ayat"${dis}>${opsiSrc(p.src)}</select>${p.src === 'surat' ? `<select id="p-ns" data-ns aria-label="Surat"${dis}>${opsiSurat(p.ns || 1)}</select>` : ''}`}</div>
  <article class="sheet"><div class="deco pita">${G.pita()}</div><div class="deco mawar">${G.mawar()}</div>${hari || punya ? `<a class="day" href="#tracker">Hari ke-${hari || +punya}</a>` : ''}
  <section data-sec="judul"><h1 class="jt">Quran<em>Journal</em></h1>${rich('ti', 'sub', 'Judul', 'Judul halaman')}
  <div class="meta"><div>${rich('th', '', 'Tema', 'Tema')}</div>${tgl('d', 'Tanggal', e.d)}</div></section>
  <div class="cols"><div class="col">
   <section class="verse c1" data-sec="ayat"><h2>Surah ${esc(nama(v))}</h2><p class="ayah" lang="ar">${esc(q[0])}</p>${rich('tr', '', '', '', 1)}</section>
   <section class="c3" data-sec="notes"><h2 class="bar">Poin-poin penting</h2>${note('notes', '', 'Tulis poin yang kamu tangkap…', 'Poin-poin penting', '252px')}</section>
   <section class="c5" data-sec="pause"><h2 class="bar">Berhenti sejenak dan renungkan</h2>${rich('q', 'prompt', 'Pertanyaan', 'Pertanyaan renungan')}${note('pause', 'cream', 'Jawabanku…', 'Jawaban renungan', '170px')}</section>
  </div><div class="col">
   <section class="lesson c2" data-sec="les"><h2>Main lesson</h2>${rich('les', '', 'Tulis pelajaran utama ayat ini…', 'Pelajaran utama')}<p class="src">(Referensi: Tafsir Ringkas Kemenag RI atas QS. ${s}:${a}. Teksnya bisa kamu edit.)</p><button class="txt" id="lengkap" aria-expanded="false">Baca tafsir lengkap</button><div id="lg" hidden></div></section>
   <section class="think c4" data-sec="think"><h2 class="bar">Renungan dan pemikiranku</h2><div>${rich('qt', 'prompt', 'Pertanyaan', 'Pertanyaan pemantik')}</div>${note('think', '', 'Tulis renunganmu…', 'Renungan dan pemikiranku', '216px')}</section>
   <section class="step c6" data-sec="step"><h2>Satu langkah kecil</h2>${rich('step', '', 'Langkah kecilku', 'Satu langkah kecil')}<label class="tick"><input type="checkbox" id="stepok"${e.ok ? ' checked' : ''}${dis}>Sudah kulakukan</label></section>
  </div></div>
  <div class="foot">${hari ? `<button class="btn ${dn ? 'line' : 'wine'}" id="selesai"${dis}>${dn ? `Hari ke-${hari} selesai ✓` : `Tandai hari ke-${hari} selesai`}</button>` : !punya && next <= 30 ? `<button class="btn wine" id="jadihari" data-n="${next}"${dis}>Jadikan ayat hari ke-${next}</button>` : '<span></span>'}<a class="back" href="#tracker">Kembali ke pelacak jurnal <span class="mini">${G.mawar()}</span></a></div></article>`;
  isiSemua(); if (lgBuka === v) bukaLengkap();
}
let lgBuka = '';
async function bukaLengkap() {
  const [s, a] = cur.v.split(':'), v = cur.v, b = $('#lengkap'), k = $('#lg'); lgBuka = v; b.setAttribute('aria-expanded', 'true'); b.textContent = 'Memuat…';
  try { const t = (await muat('t', s, a))[0]; if (cur.v !== v || !b.isConnected) return; cur.def.lg = t; k.hidden = false; k.innerHTML = `<div class="long">${rich('lg', '', '', '', 1)}</div><p class="src">(Tafsir Kemenag RI, lengkap)</p>`; tulis($('.rich', k), isi('lg')); b.textContent = 'Tutup tafsir lengkap'; }
  catch { if (b.isConnected) { b.textContent = 'Gagal memuat, coba lagi'; lgBuka = ''; b.setAttribute('aria-expanded', 'false'); } }
}
/* ---------- cadangan ---------- */
async function cadangkan() {
  const nm = `cadangan-jurnal-quran-${iso(new Date())}.json`, isiF = JSON.stringify({ app: 'jurnal-quran', versi: 1, docs: [...docs] });
  if (lokal || window.claude?.mandiri) {
    const f = new File([isiF], nm, { type: 'application/json' });
    if (matchMedia('(pointer:coarse)').matches && navigator.canShare?.({ files: [f] })) { try { await navigator.share({ files: [f] }); } catch (e) { if (e.name !== 'AbortError') tip('Cadangan belum tersimpan. Coba lagi.'); } return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = nm; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 9000); return;
  }
  try { const d = await claude.use('downloads'); if (!d) throw 0; await d.save({ filename: nm, data: isiF }); tip('Cadangan disimpan.'); }
  catch (e) { if (e?.code !== 'declined') tip('Cadangan belum bisa disimpan di sini. Coba buka lewat Safari.'); }
}
const objek = x => x && typeof x === 'object' && !Array.isArray(x);
function layak(id, d) {
  if (!objek(d) || JSON.stringify(d).length > 180000) return false;
  for (const f of ['th', 'ti', 'les', 'tr', 'lg', 'notes', 'think', 'pause', 'q', 'qt', 'step', 'need', 'r10', 'r20', 'r30', 'doa']) if (d[f] !== undefined && !(objek(d[f]) && (d[f].t === undefined || typeof d[f].t === 'string') && Array.isArray(d[f].m) && d[f].m.every(x => Array.isArray(x) && Number.isInteger(x[0]) && Number.isInteger(x[1]) && /^[pvygbu ]+$/.test(x[2])))) return false;
  if (d.st !== undefined && !(Array.isArray(d.st) && d.st.every(x => objek(x) && NAMA[x.k] && typeof x.q === 'string' && [x.x, x.y, x.w].every(Number.isFinite)))) return false;
  if (d.ink !== undefined && !(objek(d.ink) && Object.values(d.ink).every(a => Array.isArray(a) && a.every(x => objek(x) && /^-?\d+,-?\d+( -?\d+,-?\d+)*$/.test(x.p))))) return false;
  if (id === 'profil') return d.days === undefined || (objek(d.days) && Object.entries(d.days).every(([n, x]) => +n >= 1 && +n <= 30 && objek(x) && /^\d+:\d+$/.test(x.v) && sah(...x.v.split(':').map(Number)))) && (d.ns === undefined || sah(d.ns, d.na || 1));
  return Number.isInteger(d.s) && Number.isInteger(d.a) && sah(d.s, d.a) && id === `e-${d.s}-${d.a}`;
}
async function pulihkan(file) {
  let j; try { j = JSON.parse(await file.text()); } catch {}
  if (j?.app !== 'jurnal-quran' || !Array.isArray(j.docs)) return tip('Berkas ini bukan cadangan Jurnal Qur\'an.');
  if (!ready) return tip('Tunggu sampai catatan selesai dimuat, lalu coba lagi.');
  let n = 0, lama = 0, rusak = 0;
  for (const x of j.docs) {
    const [id, d] = Array.isArray(x) ? x : [];
    if (typeof id !== 'string' || !layak(id, d)) { rusak++; continue; }
    if ((docs.get(id)?.up || 0) >= (d.up || 0) && docs.has(id)) { lama++; continue; }
    docs.set(id, { ...d, up: Date.now() }); dirty.add(id); if (id !== 'profil') n++;
  }
  simpanNanti(0); gambar();
  tip(`${n} catatan dipulihkan.${lama ? ` ${lama} dilewati karena yang di sini sama atau lebih baru.` : ''}${rusak ? ` ${rusak} tidak terbaca.` : ''}`, 'Tutup', () => {});
}
function halCatatan() {
  cur = { id: '', def: {} };
  const rows = [...docs].filter(([k, d]) => k.startsWith('e-') && sah(d.s, d.a)).sort((a, b) => (b[1].up || 0) - (a[1].up || 0));
  const hariDari = {}; for (const [n, d] of Object.entries(P().days || {})) hariDari[d.v] = n;
  main.innerHTML = `<div class="sheet list"><div class="deco pita">${G.pita()}</div><div class="deco mawar">${G.mawar()}</div><h1>Catatanku</h1>${rows.length ? `<input id="cari" type="search" placeholder="Cari surat, judul, atau isi catatan" aria-label="Cari catatan"><div id="rows">${rows.map(([k, d]) => {
    const v = d.s + ':' + d.a, pil = PILIHAN.find(x => x[0] === d.s && x[1] === d.a), ti = d.ti?.t || pil?.[3] || '', c = [d.notes?.t, d.think?.t, d.pause?.t].filter(Boolean).join(' · '), ink = Object.values(d.ink || {}).some(x => x.length);
    return `<div class="row" data-id="${esc(k)}"><a href="#qs-${d.s}-${d.a}"><b>QS. ${esc(nama(v))}</b>${ti ? `<span>${esc(ti)}</span>` : ''}<p>${esc(c || (ink ? 'Tulisan tangan' : 'Belum ada catatan tertulis'))}</p><small>${esc(tglId(d.d))}${hariDari[v] ? ` · Hari ke-${+hariDari[v]}` : ''}</small></a><button class="txt" data-del="${esc(k)}" aria-label="Hapus catatan ${esc(nama(v))}">Hapus</button></div>`; }).join('')}</div><p id="nihil" class="src" hidden>Tidak ada catatan yang cocok.</p>`
    : `<div class="empty"><p>${ready ? 'Belum ada catatan. Buka satu ayat dan mulai menulis; semuanya akan terkumpul di sini.' : 'Memuat catatan…'}</p><a class="btn wine" href="#ayat">Buka jurnal ayat</a></div>`}<div class="foot cad"><button class="btn line" id="cadang"${docs.size && ready ? '' : ' disabled'}>Cadangkan catatan</button><label class="btn line" tabindex="0">Pulihkan dari cadangan<input type="file" id="pulih" accept=".json,application/json" hidden${ready ? '' : ' disabled'}></label></div></div>`;
}
/* ---------- dzikir dan doa: hitungan disimpan di perangkat ini, mulai lagi tiap hari ---------- */
const HT = 'jurnal-quran-dzikir';
function hitung() { let h; try { h = JSON.parse(localStorage.getItem(HT)); } catch {} const d = iso(new Date()); return h?.d === d && objek(h.n) ? h : { d, n: {} }; }
const catatHit = h => { try { localStorage.setItem(HT, JSON.stringify(h)); } catch {} };
const cukup = (it, n) => n >= (it.min || it.x);
const selesaiDz = (g, h) => { const w = g.isi.map((it, i) => [it, h.n[g.id + '-' + i] || 0]).filter(([it]) => !it.op); return [w.filter(([it, n]) => cukup(it, n)).length, w.length]; };
const isiHit = (it, n) => n >= it.x ? '<b>Selesai ✓</b>' : it.x === 1 ? '<b>Tandai sudah dibaca</b>' : `<b>${n} / ${it.x}</b><span>${cukup(it, n) ? 'Sudah cukup, boleh lanjut' : 'Ketuk setiap kali membaca'}</span>`;
function halDzikir() {
  cur = { id: 'profil', def: {} }; const h = hitung(), j = new Date().getHours(), kini = j >= 3 && j < 11 ? 'pagi' : j >= 15 && j < 21 ? 'petang' : '';
  const kartu = g => { const [n, t] = selesaiDz(g, h); return `<a href="#dz-${g.id}"${g.id === kini ? ' class="kini"' : ''}><b>${esc(g.n)}</b><span>${esc(g.k)}</span><small>${n >= t ? 'Selesai hari ini ✓' : n ? `${n} dari ${t} selesai` : `${g.isi.length} bacaan`}</small></a>`; };
  main.innerHTML = `<div class="sheet list"><div class="deco pita">${G.pita()}</div><div class="deco mawar">${G.mawar()}</div><h1>Dzikir &amp; doa</h1>
  <div class="dzm dua">${DZIKIR.slice(0, 2).map(kartu).join('')}</div><h2 class="dzj">Kumpulan doa</h2><div class="dzm">${DZIKIR.slice(2).map(kartu).join('')}</div>
  <section data-sec="doa" class="dzd"><h2 class="bar">Doa-doaku</h2>${note('doa', '', 'Tulis doa dan harapanmu…', 'Doa-doaku', '216px')}</section></div>`;
  isiSemua();
}
function halDz(g) {
  cur = { id: '', def: {} }; const h = hitung(), [n, t] = selesaiDz(g, h);
  main.innerHTML = `<div class="sheet list dz"><div class="deco pita">${G.pita()}</div><div class="deco mawar">${G.mawar()}</div><h1>${esc(g.n)}</h1>
  <p class="dzp"><span id="dzn" role="status">${n} dari ${t} selesai</span><button class="txt" data-dz="${g.id}">Ulangi dari awal</button></p>${g.cat ? `<p class="dzc">${esc(g.cat)}</p>` : ''}
  ${g.isi.map((it, i) => { const c = h.n[g.id + '-' + i] || 0; return `<article class="dzi${cukup(it, c) ? ' ok' : ''}"><h2>${i + 1}. ${esc(it.j)}</h2><p class="kali">Dibaca ${it.min ? `${it.min}x atau ${it.x}x` : it.x + 'x'}</p><p class="ayah" lang="ar">${esc(it.ar)}</p><p class="arti">${esc(it.arti)}</p>${it.ket ? `<p class="ket">${esc(it.ket)}</p>` : ''}<p class="src">${esc(it.smb)}</p><button class="hit" data-hit="${g.id}-${i}">${isiHit(it, c)}</button></article>`; }).join('')}
  ${g.kred ? `<p class="src">${esc(g.kred)}</p>` : ''}<div class="foot"><span></span><a class="back" href="#dzikir">Kembali ke dzikir dan doa <span class="mini">${G.mawar()}</span></a></div></div>`;
}
function ketukDz(b) {
  const k = b.dataset.hit, [id, i] = k.split('-'), g = DZIKIR.find(x => x.id === id), it = g.isi[i], h = hitung(), n = h.n[k] || 0, [sb] = selesaiDz(g, h);
  h.n[k] = n < it.x ? n + 1 : it.x === 1 ? 0 : n; catatHit(h);
  b.innerHTML = isiHit(it, h.n[k]); b.closest('article').classList.toggle('ok', cukup(it, h.n[k]));
  const [a, t] = selesaiDz(g, h); $('#dzn').textContent = `${a} dari ${t} selesai`; if (a === t && sb < t) tip(`Alhamdulillah, ${g.n} selesai.`);
}
/* ---------- al-qur'an dan terjemahan ---------- */
const arab = n => String(n).replace(/\d/g, x => '٠١٢٣٤٥٦٧٨٩'[x]), TJ = 'jurnal-quran-terjemah';
const akhirBaca = () => { const m = /^(\d+):(\d+)$/.exec(P().baca || ''); return m && sah(+m[1], +m[2]) ? [+m[1], +m[2]] : null; };
const polos = t => t.toLowerCase().replace(/[^a-z0-9]/g, '');
function halQuran() {
  cur = { id: '', def: {} }; const b = akhirBaca();
  main.innerHTML = `<div class="sheet list"><div class="deco pita">${G.pita()}</div><div class="deco mawar">${G.mawar()}</div><h1>Al-Qur'an</h1>
  ${b ? `<a class="qlj" href="#quran-${b[0]}-${b[1]}"><span>Lanjutkan membaca</span><b>${esc(SURAT[b[0] - 1][0])}, ayat ${b[1]}</b></a>` : ''}
  <a class="qlj bku" href="#buku"><span>Mode buku</span><b>Buka mushaf${+localStorage.getItem(HB) ? ', halaman ' + +localStorage.getItem(HB) : ''}</b></a>
  <input id="cariq" type="search" placeholder="Cari surat, misalnya Yasin atau 36" aria-label="Cari surat">
  <div class="qd">${SURAT.map((x, i) => `<a href="#quran-${i + 1}" data-c="${polos(x[0] + x[1])}"><i>${i + 1}</i><span><b>${esc(x[0])}</b><small>${esc(x[1])}, ${x[2]} ayat</small></span></a>`).join('')}</div><p id="nihilq" class="src" hidden>Surat tidak ditemukan. Coba ejaan lain atau nomor suratnya.</p><p class="src">Mode buku: mushaf Madinah dari King Fahd Complex, hurufnya dimuat dari Quran.com. Versi 15.</p></div>`;
}
async function halBaca(s, a, k) {
  cur = { id: '', def: {} }; let r;
  if (!main.querySelector('.sheet')) main.innerHTML = '<p class="wait">Membuka surat…</p>';
  try { r = (await berkas('q' + PAKET.q[s - 1])).filter(x => x[0] === s); } catch { if (k === tok) main.innerHTML = '<p class="wait">Surat belum bisa dimuat. <button class="btn" id="ulang">Coba lagi</button></p>'; return; }
  if (k !== tok) return;
  const x = SURAT[s - 1], b = akhirBaca(), tj = localStorage.getItem(TJ) !== '0', l = (n, t) => SURAT[n - 1] ? `<a class="btn line" href="#quran-${n}">${t(esc(SURAT[n - 1][0]))}</a>` : '<span></span>';
  main.innerHTML = `<div class="sheet list dz qb${tj ? '' : ' polos'}"><div class="deco pita">${G.pita()}</div><div class="deco mawar">${G.mawar()}</div><h1>${esc(x[0])}</h1><p class="asp">${esc(x[1])}, ${x[2]} ayat</p>
  <div class="qal"><button class="btn line" id="tj" aria-pressed="${tj}">${tj ? 'Sembunyikan' : 'Tampilkan'} arti</button><label>Ke ayat <input type="number" inputmode="numeric" id="q-a" min="1" max="${x[2]}" value="${a || 1}"></label></div>
  <div class="qal qsr"><button class="btn wine" id="qputar">Putar surat</button><label>Qari <select id="qari">${QARI.map((q, i) => `<option value="${i}"${q === qari() ? ' selected' : ''}>${esc(q[0])}</option>`).join('')}</select></label></div>
  <a class="btn bkl" href="#buku-${s}-${a || 1}">Buka di mode buku</a>
  ${s === 1 || s === 9 ? '' : `<p class="ayah bis" lang="ar">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>`}
  ${r.map(([, n, ar, t]) => `<article class="qa${b && b[0] === s && b[1] === n ? ' tanda' : ''}" id="qa-${n}"><p class="ayah" lang="ar">${esc(ar.trim())} <span class="no">۝${arab(n)}</span></p><p class="arti">${n}. ${esc(t)}</p><div><button class="txt" data-putar="${s}:${n}">Putar</button><button class="txt" data-baca="${s}:${n}">${b && b[0] === s && b[1] === n ? 'Terakhir dibaca ✓' : 'Tandai terakhir dibaca'}</button><a class="txt" href="#qs-${s}-${n}">${docs.has(`e-${s}-${n}`) ? 'Buka jurnalku' : 'Jurnalkan'}</a></div></article>`).join('')}
  <p class="src">Teks dan terjemahan: Kementerian Agama RI. Murottal: everyayah.com.</p><div class="asv">${l(s - 1, n => '‹ ' + n)}${l(s + 1, n => n + ' ›')}</div>
  <div class="foot"><span></span><a class="back" href="#quran">Kembali ke daftar surat <span class="mini">${G.mawar()}</span></a></div></div>`;
}
const keAyat = n => $('#qa-' + n)?.scrollIntoView({ block: 'start' });
function tandaiBaca(v) {
  const lama = P().baca, [, n] = v.split(':'); ubah('profil', p => { p.baca = lama === v ? '' : v; });
  $$('.qa', main).forEach(x => { const t = x.id === 'qa-' + n && lama !== v; x.classList.toggle('tanda', t); $('[data-baca]', x).textContent = t ? 'Terakhir dibaca ✓' : 'Tandai terakhir dibaca'; });
  const m = $('.may [data-baca]', main); if (m) m.textContent = lama !== v ? 'Terakhir dibaca ✓' : 'Tandai';
  if (lama !== v) tip(`Ditandai: ${nama(v)}.`);
}

/* ---------- murottal: suara diputar langsung dari internet, per ayat ---------- */
// [nama qari, folder everyayah.com, edisi cdn.islamic.network sebagai cadangan]
const QARI = [['Mishary Alafasy', 'Alafasy_128kbps', '128/ar.alafasy'], ['Maher Al-Muaiqly', 'MaherAlMuaiqly128kbps', '128/ar.mahermuaiqly'], ['Abdurrahman As-Sudais', 'Abdurrahmaan_As-Sudais_192kbps', '192/ar.abdurrahmaansudais'], ['Mahmud Khalil Al-Husary', 'Husary_128kbps', '128/ar.husary']];
const QK = 'jurnal-quran-qari', IK = { main: 'M8 5v14l11-7z', jeda: 'M7 5h4v14H7zM13 5h4v14h-4z', mundur: 'M6 5h2.5v14H6zM19 5v14L9 12z', maju: 'M15.500 5H18v14h-2.500zM5 5v14l10-7z', tutup: 'M6.400 5L12 10.600 17.600 5 19 6.400 13.400 12l5.600 5.600-1.400 1.400-5.600-5.600L6.400 19 5 17.600 10.600 12 5 6.400z' };
const ikon = k => `<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="${IK[k]}"/></svg>`;
const suara = new Audio(), susulan = new Audio(); susulan.preload = 'auto'; susulan.muted = true;
let sr = null; // { s, a, bis, cad }: surat, ayat, sedang basmalah, memakai sumber cadangan
const qari = () => QARI[+localStorage.getItem(QK)] || QARI[0];
const tiga = n => String(n).padStart(3, '0');
const alamat = (s, a, cad) => cad ? `https://cdn.islamic.network/quran/audio/${qari()[2]}/${SURAT.slice(0, s - 1).reduce((n, x) => n + x[2], 0) + a}.mp3` : `https://everyayah.com/data/${qari()[1]}/${tiga(s)}${tiga(a)}.mp3`;
function putarAyat(s, a, bis = false, cad = false) {
  sr = { s, a, bis, cad }; suara.src = bis ? alamat(1, 1, cad) : alamat(s, a, cad); suara.play().catch(() => {}); gbrSuara(true);
  const nx = bis ? a : a + 1; if (nx <= SURAT[s - 1][2]) susulan.src = alamat(s, nx, cad);
  if ('mediaSession' in navigator) navigator.mediaSession.metadata = new MediaMetadata({ title: `${SURAT[s - 1][0]}, ayat ${a}`, artist: qari()[0], album: "Al-Qur'an", artwork: [{ src: 'ikon-512.png', sizes: '512x512', type: 'image/png' }] });
}
const lompatAyat = n => { if (!sr) return; const a = sr.a + n; if (a >= 1 && a <= SURAT[sr.s - 1][2]) putarAyat(sr.s, a, false, sr.cad); };
const jeda = () => suara.paused ? suara.play().catch(() => {}) : suara.pause();
function tutupSuara() { sr = null; suara.pause(); suara.removeAttribute('src'); gbrSuara(); }
function gbrSuara(ikut) {
  suaraBuku(ikut);
  let el = $('#suara'); const jalan = !!sr && !suara.paused;
  for (const x of $$('.qa', main)) { const ini = sr && x.id === 'qa-' + sr.a && $('[data-putar]', x).dataset.putar === sr.s + ':' + sr.a; x.classList.toggle('bunyi', !!ini); $('[data-putar]', x).textContent = ini && jalan ? 'Jeda' : 'Putar'; if (ini && ikut) { const r = x.getBoundingClientRect(), m = main.getBoundingClientRect(); if (r.top < m.top || r.bottom > m.bottom) x.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); } }
  if (!sr) { el?.remove(); return; }
  if (!el) { el = document.createElement('div'); el.id = 'suara'; el.setAttribute('role', 'group'); el.setAttribute('aria-label', 'Pemutar murottal'); el.innerHTML = `<a></a><button data-p="mundur" aria-label="Ayat sebelumnya">${ikon('mundur')}</button><button data-p="jeda"></button><button data-p="maju" aria-label="Ayat berikutnya">${ikon('maju')}</button><button data-p="tutup" aria-label="Tutup pemutar">${ikon('tutup')}</button>`; $('#shell').after(el); el.onclick = e => { const k = e.target.closest('button')?.dataset.p; if (k === 'jeda') jeda(); else if (k === 'tutup') tutupSuara(); else if (k) lompatAyat(k === 'maju' ? 1 : -1); }; }
  const t = $('a', el); t.href = `#${$('.mus', main) ? 'buku' : 'quran'}-${sr.s}-${sr.a}`; t.innerHTML = `<b>${esc(SURAT[sr.s - 1][0])}: ${sr.a}</b><span>${sr.bis ? 'Basmalah' : esc(qari()[0])}</span>`;
  const b = $('[data-p=jeda]', el); b.innerHTML = ikon(jalan ? 'jeda' : 'main'); b.setAttribute('aria-label', jalan ? 'Jeda' : 'Putar');
  $('[data-p=mundur]', el).disabled = sr.a <= 1; $('[data-p=maju]', el).disabled = sr.a >= SURAT[sr.s - 1][2];
}
suara.addEventListener('play', () => gbrSuara()); suara.addEventListener('pause', () => gbrSuara());
suara.addEventListener('ended', () => { if (!sr) return; if (sr.bis) return putarAyat(sr.s, sr.a, false, sr.cad); if (sr.a < SURAT[sr.s - 1][2]) lompatAyat(1); else { tip(`Selesai: ${SURAT[sr.s - 1][0]}.`); tutupSuara(); } });
suara.addEventListener('error', () => { if (!sr || !suara.getAttribute('src')) return; if (!sr.cad && navigator.onLine) return putarAyat(sr.s, sr.a, sr.bis, true); suara.pause(); gbrSuara(); tip(navigator.onLine ? 'Suara belum bisa diputar. Coba lagi sebentar.' : 'Murottal butuh internet.', 'Coba lagi', () => sr && putarAyat(sr.s, sr.a, sr.bis)); });
if ('mediaSession' in navigator) for (const [k, fn] of [['play', jeda], ['pause', jeda], ['previoustrack', () => lompatAyat(-1)], ['nexttrack', () => lompatAyat(1)]]) try { navigator.mediaSession.setActionHandler(k, fn); } catch {}

/* ---------- mode buku: halaman mushaf Madinah, 604 halaman ---------- */
// data/mushaf.json: p = tiap halaman [baris, letak tanda akhir ayat]; baris > 0 jumlah huruf, 0 basmalah, < 0 judul surat. Huruf tiap halaman dari Quran.com.
const HB = 'jurnal-quran-hal', hurufH = {}; let mus = null, bk = null; // bk = { p, dua }
const lebarDua = () => main.clientWidth >= 900 && main.clientWidth > main.clientHeight;
const muatHuruf = p => hurufH[p] ||= (async () => { const x = new FontFace('Mushaf' + p, `url(https://verses.quran.com/fonts/quran/hafs/v2/woff2/p${p}.woff2)`); await x.load(); document.fonts.add(x); })().catch(e => { delete hurufH[p]; throw e; });
async function muatMushaf() {
  if (mus) return mus; const d = await berkas('mushaf'), ay = [], awal = []; let n = 0;
  SURAT.forEach((x, i) => { for (let a = 1; a <= x[2]; a++) ay.push([i + 1, a]); }); for (const [, E] of d.p) { awal.push(n); n += E.length; }
  return mus = { ...d, ay, awal, hal: (s, a) => { const i = SURAT.slice(0, s - 1).reduce((m, x) => m + x[2], 0) + a - 1; let p = 604; while (awal[p - 1] > i) p--; return p; } };
}
function isiHal(p) {
  if (p < 1 || p > 604) return '<div class="hal kosong"></div>';
  const [L, E] = mus.p[p - 1], i0 = mus.awal[p - 1], [s0] = mus.ay[i0], hrf = (a, b) => { let t = ''; for (; a < b; a++) { const c = String.fromCharCode(0xfc41 + a); t += a ? c : `<i class="hp">${c}</i>`; } return t; }; let k = 0, j = 0;
  const baris = L.map(x => {
    if (x < 0) return `<div class="mj"><span>سورة ${mus.n[-x - 1]}</span></div>`;
    if (!x) return `<div class="mb"><span style="font-family:Mushaf1">${hrf(0, 4)}</span></div>`;
    let t = ''; const u = k + x; while (k < u) { const b = Math.min(u, E[j] + 1), v = mus.ay[i0 + j].join(':'); t += `<span data-ay="${v}" role="button" tabindex="0" aria-label="${esc(nama(v))}">${hrf(k, b)}</span>`; k = b; if (k > E[j]) j++; }
    return `<div class="mt"><p>${t}</p></div>`;
  }).join('');
  return `<section class="hal" data-hal="${p}" aria-label="Halaman ${p}"><header><span>Juz ${mus.j.filter(x => x <= i0).length}</span><span>${esc(SURAT[s0 - 1][0])}</span></header><div class="mz" lang="ar" style="font-family:Mushaf${p}">${baris}</div><footer>${p}</footer><div class="mw">Membuka halaman…</div></section>`;
}
// Di layar lebar halaman ganjil ada di kanan, seperti mushaf cetak.
const lembar = p => bk.dua ? (p = p % 2 ? p : p - 1, `<div class="lbr dua">${isiHal(p + 1)}${isiHal(p)}</div>`) : `<div class="lbr">${isiHal(p)}</div>`;
async function hurufHal(el) {
  const p = +el.dataset.hal, w = $('.mw', el);
  try { await Promise.all([muatHuruf(p), muatHuruf(1)]); el.classList.add('siap'); } catch { w.innerHTML = 'Halaman ini belum tersimpan, jadi butuh internet. <button class="btn" data-ulanghal>Coba lagi</button>'; }
}
function gbrBuku() {
  bk.dua = lebarDua(); if (bk.dua && bk.p % 2 === 0) bk.p--; const l = bk.dua ? 2 : 1, p = bk.p, r = $('.mur', main);
  r.innerHTML = `<div class="mul">${[p + l, p, p - l].map(lembar).join('')}</div>`; $$('.hal[data-hal]', r).forEach(hurufHal);
  $('#mhal').value = p; $('[data-balik="1"]', main).disabled = p + l > 604; $('[data-balik="-1"]', main).disabled = p <= 1;
  try { localStorage.setItem(HB, p); } catch {} rutK = 'buku-' + p; history.replaceState(null, '', '#' + rutK); tutupAyat(); gbrSuara();
}
function balikHal(n) {
  if (!bk || bk.gerak) return; const l = bk.dua ? 2 : 1, p = bk.p + n * l, t = $('.mul', main); if (p < 1 || p > 604) { t.style.transform = ''; return; }
  const k = tok, usai = () => { if (k !== tok || !bk?.gerak) return; bk.gerak = false; bk.p = p; gbrBuku(); }; bk.gerak = true;
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return usai();
  t.classList.add('jalan'); t.style.transform = `translateX(${n * 100}%)`; setTimeout(usai, 300);
}
async function halBuku(p, a, k) {
  cur = { id: '', def: {} }; main.innerHTML = '<p class="wait">Membuka mushaf…</p>';
  try { await muatMushaf(); } catch { if (k === tok) main.innerHTML = '<p class="wait">Mushaf belum bisa dimuat. <button class="btn" id="ulang">Coba lagi</button></p>'; return; }
  if (k !== tok) return; const b = akhirBaca();
  bk = { p: a ? mus.hal(p, a) : p || +localStorage.getItem(HB) || (b ? mus.hal(...b) : 1) }; if (!(bk.p >= 1 && bk.p <= 604)) bk.p = 1;
  main.innerHTML = `<div class="mus"><div class="mur"></div><div class="mun"><a class="btn line" href="#quran">Daftar surat</a><button class="btn line" data-balik="1" aria-label="Halaman berikutnya">‹</button><label>Hal. <input type="number" inputmode="numeric" id="mhal" min="1" max="604" aria-label="Nomor halaman"></label><button class="btn line" data-balik="-1" aria-label="Halaman sebelumnya">›</button></div><div class="may" hidden></div></div>`;
  gbrBuku(); geserHal($('.mur', main));
}
function geserHal(r) {
  let x0 = null, y0, dx = 0;
  r.onpointerdown = e => { if (!e.isPrimary || bk.gerak || e.button) { x0 = null; return; } x0 = e.clientX; y0 = e.clientY; dx = 0; bk.seret = false; };
  r.onpointermove = e => { if (x0 === null) return; dx = e.clientX - x0; if (!bk.seret) { if (Math.abs(dx) < 10 || Math.abs(dx) < Math.abs(e.clientY - y0)) return; bk.seret = true; try { r.setPointerCapture(e.pointerId); } catch {} } $('.mul', r).style.transform = `translateX(${dx}px)`; };
  r.onpointerup = r.onpointercancel = e => { if (x0 === null) return; x0 = null; if (!bk.seret) return; if (e.type === 'pointerup' && Math.abs(dx) > 50) balikHal(dx > 0 ? 1 : -1); else $('.mul', r).style.transform = ''; };
}
async function bukaAyat(v) {
  const el = $('.may', main), [s, a] = v.split(':').map(Number), k = tok; bk.v = v; let t;
  try { t = (await berkas('q' + PAKET.q[s - 1])).find(x => x[0] === s && x[1] === a)[3]; } catch { t = 'Arti ayat ini belum bisa dimuat.'; }
  if (k !== tok || bk.v !== v) return;
  el.innerHTML = `<div class="mah"><b>${esc(nama(v))}</b><button data-tutupay aria-label="Tutup arti">${ikon('tutup')}</button></div><p>${esc(t)}</p><div class="mat"><button class="btn wine" data-putar="${v}">Putar</button><button class="btn line" data-baca="${v}">${P().baca === v ? 'Terakhir dibaca ✓' : 'Tandai'}</button><a class="btn line" href="#qs-${s}-${a}">${docs.has(`e-${s}-${a}`) ? 'Buka jurnalku' : 'Jurnalkan'}</a></div>`;
  el.hidden = false; gbrSuara();
}
function tutupAyat() { if (bk) bk.v = ''; const el = $('.may', main); if (el) el.hidden = true; $$('.pilih', main).forEach(x => x.classList.remove('pilih')); }
function suaraBuku(ikut) {
  if (!$('.mus', main) || !bk) return; const v = sr ? sr.s + ':' + sr.a : '';
  if (ikut && sr) { const p = mus.hal(sr.s, sr.a), l = bk.dua ? 2 : 1; if (p < bk.p || p >= bk.p + l) { if (p === bk.p + l) return balikHal(1); bk.p = p; return gbrBuku(); } }
  $$('[data-ay]', main).forEach(x => { x.classList.toggle('bunyi', x.dataset.ay === v); x.classList.toggle('pilih', x.dataset.ay === bk.v); });
  const b = $('.may [data-putar]', main); if (b) b.textContent = b.dataset.putar === v && !suara.paused ? 'Jeda' : 'Putar';
}
addEventListener('resize', () => { if ($('.mus', main) && bk && lebarDua() !== bk.dua) gbrBuku(); });
addEventListener('keydown', e => { if (!$('.mus', main) || e.target.matches('input,select')) return; if (e.key === 'ArrowLeft') balikHal(1); else if (e.key === 'ArrowRight') balikHal(-1); else if (e.key === 'Escape') tutupAyat(); else if ((e.key === 'Enter' || e.key === ' ') && e.target.dataset?.ay) { e.preventDefault(); bukaAyat(e.target.dataset.ay); } });

/* ---------- tema warna: tersimpan di tiap perangkat ---------- */
const TM = 'jurnal-quran-tema', TEMA = [['pink', 'Pink', '#fbdbe1', '#f8d3da', '#a8475e'], ['mustard', 'Mustard', '#6b4a08', '#94690f', '#d9a62e'], ['cokelat', 'Cokelat', '#43281a', '#6d4632', '#b98463'], ['ungu', 'Ungu', '#3a2152', '#5d3d7e', '#a883cc']];
const temaKini = () => document.documentElement.dataset.tema || 'pink';
function pakaiTema(t) {
  const x = TEMA.find(x => x[0] === t) || TEMA[0], h = document.documentElement; if (x[0] === 'pink') delete h.dataset.tema; else h.dataset.tema = x[0];
  $('meta[name=theme-color]').content = x[2]; try { localStorage.setItem(TM, x[0]); } catch {}
}
function pilihTema() {
  const d = document.createElement('dialog'); d.className = 'kotak';
  d.innerHTML = `<h2>Tema warna</h2><div class="tm">${TEMA.map(([k, n, a, b, c]) => `<button data-pilih="${k}" aria-pressed="${k === temaKini()}"><i style="--a:${a};--b:${b};--c:${c}"></i>${n}</button>`).join('')}</div><button class="btn wine" data-selesai>Selesai</button>`;
  d.onclick = e => { const b = e.target.closest('button'); if (!b) return; if ('selesai' in b.dataset) return d.close(); pakaiTema(b.dataset.pilih); $$('.tm button', d).forEach(x => x.setAttribute('aria-pressed', x === b)); };
  d.onclose = () => d.remove(); document.body.append(d); d.showModal();
}
{ const b = document.createElement('button'); b.id = 'tema'; b.innerHTML = '<i></i><span>Tema</span>'; b.setAttribute('aria-label', 'Tema warna'); b.onclick = pilihTema; $('#state').after(b); }

/* ---------- asmaul husna ---------- */
const SUMBER = { q: () => '', s: e => `Nama ini disebut dalam hadits (HR. ${e.hr}).`, m: () => 'Nama ini ada dalam daftar asmaul husna yang populer. Dalil di atas menunjukkan maknanya, bukan menyebutnya langsung sebagai nama Allah.' };
function halAsma() {
  cur = { id: '', def: {} };
  main.innerHTML = `<div class="sheet list"><div class="deco pita">${G.pita()}</div><div class="deco mawar">${G.mawar()}</div><h1>Asmaul Husna</h1><p class="asp">Ketuk satu nama untuk membaca penjelasannya.</p>
  <div class="asg">${ASMA.map((e, i) => `<a href="#asma-${i}" id="as-${i}"><b lang="ar">${e.ar}</b><strong>${i ? i + '. ' : ''}${esc(e.n)}</strong><span>${esc(e.arti)}</span></a>`).join('')}</div>
  <div class="dzc asc"><p>“Sesungguhnya Allah memiliki sembilan puluh sembilan nama, seratus kurang satu. Barangsiapa menghitungnya (menghafal, memahami, dan mengamalkannya), ia masuk surga.” (HR. Al-Bukhari no. 2736, Muslim no. 2677)</p><p>Hadits shahih ini tidak merinci nama-namanya. Daftar yang populer berasal dari riwayat at-Tirmidzi no. 3507, dan banyak ulama hadits menilai rincian daftarnya lemah. Karena itu setiap nama di sini diberi keterangan dalilnya.</p></div></div>`;
}
async function halNama(i, k) {
  const e = ASMA[i]; cur = { id: '', def: {} }; let d = e.hd;
  if (!d) { const [s, a] = e.v.split(':'); try { const q = await muat('q', s, a); d = [q[0], q[1], 'QS. ' + nama(e.v)]; } catch { d = 0; } if (k !== tok) return; }
  const ket = SUMBER[e.src](e), l = (n, t) => ASMA[n] ? `<a class="btn line" href="#asma-${n}">${t(ASMA[n].n)}</a>` : '<span></span>';
  main.innerHTML = `<div class="sheet list dz"><div class="deco pita">${G.pita()}</div><div class="deco mawar">${G.mawar()}</div><h1>${esc(e.n)}</h1>
  <div class="asn"><p lang="ar">${e.ar}</p><b>${esc(e.arti)}</b><small>${i ? `Nama ke-${i} dari 99` : 'Nama yang paling agung'}</small></div>
  <article class="dzi"><h2>Penjelasan</h2><p class="arti">${esc(e.pj)}</p></article>
  <article class="dzi"><h2>Dalil</h2>${d ? `<p class="ayah" lang="ar">${esc(d[0])}</p><p class="arti">${esc(d[1])}</p><p class="src">${esc(d[2])}</p>` : '<p class="arti">Ayatnya belum bisa dimuat. <button class="btn" id="ulang">Coba lagi</button></p>'}${ket ? `<p class="ket">${esc(ket)}</p>` : ''}${e.v ? `<a class="btn" href="#qs-${e.v.replace(':', '-')}">Jurnalkan ayat ini</a>` : ''}</article>
  <article class="dzi asa"><h2>Yang bisa diamalkan</h2><p class="arti">${esc(e.am)}</p></article>
  <div class="asv">${l(i - 1, n => '‹ ' + esc(n))}${l(i + 1, n => esc(n) + ' ›')}</div>
  <div class="foot"><span></span><a class="back" href="#asma">Kembali ke Asmaul Husna <span class="mini">${G.mawar()}</span></a></div></div>`;
}
function gambar() {
  const k = ++tok, h = location.hash.slice(1), y = main.scrollTop, sama = rutK === h, dari = /^asma-(\d+)$/.exec(rutK); rutK = h; stkSel = -1;
  let m, nav = 'tracker', janji, keA = 0;
  if ((m = /^h-(\d+)$/.exec(h)) && m[1] >= 1 && m[1] <= 30) {
    nav = 'ayat'; const n = +m[1]; let v = P().days?.[n]?.v;
    if (!v) { if (!ready) { main.innerHTML = '<p class="wait">Membuka jurnal…</p>'; return; } v = P().mode === 'urut' ? (P().ns || 1) + ':' + (P().na || 1) : acak(); setHari(n, v); }
    janji = halAyat(v, n, k);
  } else if ((m = /^qs-(\d+)-(\d+)$/.exec(h)) && sah(+m[1], +m[2])) { nav = 'ayat'; janji = halAyat(+m[1] + ':' + +m[2], 0, k); }
  else if (h === 'catatan') { nav = 'catatan'; halCatatan(); }
  else if (h === 'dzikir') { nav = 'dzikir'; halDzikir(); }
  else if ((m = /^dz-(\w+)$/.exec(h)) && (m = DZIKIR.find(g => g.id === m[1]))) { nav = 'dzikir'; halDz(m); }
  else if (h === 'quran') { nav = 'quran'; halQuran(); }
  else if ((m = /^buku(?:-(\d+)(?:-(\d+))?)?$/.exec(h)) && (!m[2] || sah(+m[1], +m[2]))) { nav = 'quran'; janji = halBuku(+m[1] || 0, +m[2] || 0, k); }
  else if ((m = /^quran-(\d+)(?:-(\d+))?$/.exec(h)) && sah(+m[1], +(m[2] || 1))) { nav = 'quran'; keA = +m[2] || 0; janji = halBaca(+m[1], keA, k); }
  else if (h === 'asma') { nav = 'asma'; halAsma(); }
  else if ((m = /^asma-(\d+)$/.exec(h)) && ASMA[m[1]]) { nav = 'asma'; janji = halNama(+m[1], k); }
  else halTracker();
  main.classList.toggle('buku', h.startsWith('buku'));
  $$('#top a').forEach(x => x.dataset.n === nav ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current'));
  const pas = () => { if (k === tok) { main.scrollTop = sama ? y : 0; railBuat(); if (keA && !sama) keAyat(keA); if (nav === 'quran') gbrSuara(); if (h === 'asma' && dari) $('#as-' + dari[1])?.scrollIntoView({ block: 'center' }); } }; janji ? janji.then(pas) : pas();
}
let akhirAyat = '';
function rute() {
  let h = location.hash.slice(1);
  if (/^(h|qs)-/.test(h)) akhirAyat = h;
  if (h === 'ayat') { if (!akhirAyat && !ready) { main.innerHTML = '<p class="wait">Membuka jurnal…</p>'; return; } let n = 1; while (n < 30 && P().days?.[n]?.done) n++; location.replace('#' + (akhirAyat || 'h-' + n)); return; }
  gambar();
}
addEventListener('hashchange', () => { tutupTip(); rute(); });

main.addEventListener('click', e => {
  if (bk && $('.mur', main)?.contains(e.target)) { if (bk.seret) { bk.seret = false; return; } const y = e.target.closest('[data-ay]'); if (y) return y.dataset.ay === bk.v ? tutupAyat() : bukaAyat(y.dataset.ay); if (!e.target.closest('button')) return tutupAyat(); }
  const b = e.target.closest('button,a'); if (!b) return; const d = b.dataset;
  if (d.a) { if (d.a === 'buang') return buangStk(stkSel); const i = stkSel; ubah(cur.id, x => { x.st[i].w = Math.min(1, Math.max(.04, x.st[i].w * (d.a === 'besar' ? 1.18 : .85))); }, 'st' + i); return tata(); }
  if (d.mode) { ubah('profil', p => { p.mode = d.mode; if (d.mode === 'urut' && cur.v) [p.ns, p.na] = geser(cur.v, 1).split(':').map(Number); }); return gambar(); }
  if (d.g) return pakai(geser(cur.v, +d.g));
  if (d.del) { const lama = clone(docs.get(d.del)); docs.delete(d.del); dirty.add(d.del); simpanNanti(); halCatatan(); return tip('Catatan dihapus.', 'Batalkan', () => { lama.up = Date.now(); docs.set(d.del, lama); dirty.add(d.del); simpanNanti(); if (location.hash === '#catatan') halCatatan(); }); }
  if (d.hit) return ketukDz(b);
  if (d.balik) return balikHal(+d.balik);
  if ('tutupay' in d) return tutupAyat();
  if ('ulanghal' in d) { b.parentNode.textContent = 'Membuka halaman…'; return $$('.hal[data-hal]', main).forEach(hurufHal); }
  if (d.putar) { const [s, a] = d.putar.split(':').map(Number); return sr && sr.s === s && sr.a === a ? jeda() : putarAyat(s, a); }
  if (b.id === 'qputar') { const s = +/^#quran-(\d+)/.exec(location.hash)[1]; return putarAyat(s, 1, s !== 1 && s !== 9); }
  if (d.baca) return ready ? tandaiBaca(d.baca) : tip('Tunggu sebentar, catatan masih dimuat.');
  if (b.id === 'tj') { const at = $$('.qa', main).find(x => x.getBoundingClientRect().bottom > main.getBoundingClientRect().top), on = $('.qb').classList.toggle('polos'); try { localStorage.setItem(TJ, on ? '0' : '1'); } catch {} b.setAttribute('aria-pressed', !on); b.textContent = (on ? 'Tampilkan' : 'Sembunyikan') + ' arti'; if (main.scrollTop > 400) at?.scrollIntoView(); return; }
  if (d.dz) { const h = hitung(); h.n = Object.fromEntries(Object.entries(h.n).filter(([k]) => !k.startsWith(d.dz + '-'))); catatHit(h); return gambar(); }
  if (b.id === 'cadang') cadangkan();
  if (b.id === 'putar') putar(b);
  if (b.id === 'ulang') gambar();
  if (b.id === 'lengkap') { if (lgBuka === cur.v) { lgBuka = ''; $('#lg').hidden = true; b.textContent = 'Baca tafsir lengkap'; b.setAttribute('aria-expanded', 'false'); } else bukaLengkap(); }
  if (b.id === 'selesai') { const n = cur.hari; ubah('profil', p => { p.days[n].done = p.days[n].done ? 0 : 1; }); gambar(); if (P().days[n].done) tip(`Alhamdulillah, hari ke-${n} selesai.`, 'Lihat tracker', () => { location.hash = 'tracker'; }); }
  if (b.id === 'jadihari') { const v = cur.v; setHari(+d.n, v); location.hash = 'h-' + d.n; }
});
main.addEventListener('change', e => {
  const t = e.target, d = t.dataset;
  if (d.d) ubah(cur.id, x => { x[d.d] = t.value; if (d.d === 'start' && t.value && !x.end) { const [y, m, h] = t.value.split('-').map(Number); x.end = iso(new Date(y, m - 1, h + 30)); $('#d-end').value = x.end; } });
  if (t.id === 'pulih' && t.files[0]) { pulihkan(t.files[0]); t.value = ''; return; }
  if (t.id === 'stepok') ubah(cur.id, x => { x.ok = t.checked ? 1 : 0; });
  if ('src' in d) { ubah('profil', p => { p.src = t.value; }); gambar(); }
  if ('ns' in d) { ubah('profil', p => { p.ns = +t.value; p.na = 1; }); gambar(); }
  if ('na' in d) { const n = Math.min(+t.max, Math.max(1, Math.round(+t.value) || 1)); t.value = n; ubah('profil', p => { p.na = n; p.ns ||= 1; }); }
  if (t.id === 'qari') { try { localStorage.setItem(QK, t.value); } catch {} if (sr) suara.paused ? tutupSuara() : putarAyat(sr.s, sr.a, sr.bis); return; }
  if (t.id === 'mhal') { const p = Math.min(604, Math.max(1, Math.round(+t.value) || bk.p)); bk.p = p; t.blur(); return gbrBuku(); }
  if (t.id === 'q-a') { t.value = Math.min(+t.max, Math.max(1, Math.round(+t.value) || 1)); keAyat(t.value); }
  if (t.id === 'p-s') pakai(t.value + ':1');
  if (t.id === 'p-a') pakai($('#p-s').value + ':' + Math.min(+t.max, Math.max(1, Math.round(+t.value) || 1)));
});
main.addEventListener('input', e => { if (e.target.id === 'cariq') { const q = polos(e.target.value), no = /^\d+$/.test(q); let n = 0; $$('.qd a', main).forEach((x, i) => { x.hidden = !(no ? String(i + 1).startsWith(q) : x.dataset.c.includes(q)); n += !x.hidden; }); $('#nihilq').hidden = !!n; return; } if (e.target.id !== 'cari') return; const q = e.target.value.toLowerCase().trim(); let n = 0; for (const r of $$('.row', main)) { r.hidden = !r.textContent.toLowerCase().includes(q); n += !r.hidden; } $('#nihil').hidden = !!n; });
let tipT = 0;
function tutupTip() { clearTimeout(tipT); $('#tip').hidden = true; }
function tip(t, aksi, fn) { const el = $('#tip'); el.textContent = t; if (aksi) { const b = document.createElement('button'); b.className = 'txt'; b.textContent = aksi; b.onclick = () => { tutupTip(); fn(); }; el.append(b); } el.hidden = false; clearTimeout(tipT); tipT = setTimeout(tutupTip, aksi ? 7000 : 3200); }

const hot = window.claude?.hot;
hot?.snapshot?.(() => ({ antre: [...new Set([...dirty, ...(inflight ? [inflight] : [])])].map(id => [id, docs.get(id) || null]) }));
const mulai = d => { if (d?.antre?.length) pulih = d.antre; rute(); sambung(); };
hot?.ready ? hot.ready(mulai) : mulai(hot?.data || {});
}
