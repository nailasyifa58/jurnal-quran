// Penyimpanan versi mandiri: catatan disimpan di perangkat (IndexedDB). Tanpa akun berhenti di situ; dengan akun disinkronkan ke Supabase.
{
const $ = s => document.querySelector(s);
const jalankan = () => { const s = document.createElement('script'); s.src = 'app.js'; document.body.append(s); };
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
if (!AWAN.url || !AWAN.key) jalankan(); // belum diatur: tersimpan di browser ini saja
else {
  const KU = 'jurnal-quran-akun', SAPA = 'jurnal-quran-sapa', LOKAL = { id: 'lokal' };
  const sb = supabase.createClient(AWAN.url, AWAN.key);
  let akun = null; try { akun = JSON.parse(localStorage.getItem(KU)); } catch {}
  let mulai = false, dengar = null, kursor = '', sinkronJalan = null, lagi = false, masalah = '', idb;
  const isi = new Map(); // id -> {id, data, up, kotor}

  /* perangkat */
  const buka = uid => new Promise((ok, no) => { const r = indexedDB.open('jurnal-quran-' + uid, 1); r.onupgradeneeded = () => { r.result.createObjectStore('d', { keyPath: 'id' }); }; r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
  const tulis = rs => new Promise((ok, no) => { const t = idb.transaction('d', 'readwrite'), o = t.objectStore('d'); rs.forEach(r => o.put(r)); t.oncomplete = () => ok(); t.onerror = t.onabort = () => no(t.error); });
  const semua = () => new Promise((ok, no) => { const r = idb.transaction('d').objectStore('d').getAll(); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
  const kotor = () => [...isi.values()].filter(r => r.kotor);
  const kabari = () => { dengar?.({ metadata: { fromCache: false, hasPendingWrites: false }, docs: [...isi.values()].filter(r => r.data).map(r => ({ id: r.id, exists: true, data: () => r.data })) }); };
  const lapor = () => { dispatchEvent(new Event('status-awan')); const e = $('#a-status'); if (e) e.textContent = teks(); };
  const teks = () => akun === LOKAL ? 'Tersimpan di perangkat ini' : masalah === 'masuk' ? 'Tersimpan di perangkat. Masuk lagi untuk sinkron' : !kotor().length && !masalah ? 'Tersimpan' : !navigator.onLine ? 'Offline, tersimpan di perangkat' : masalah ? 'Tersimpan di perangkat, sinkron dicoba lagi' : 'Menyinkronkan…';

  async function simpan(id, data) {
    const up = Math.max(data?.up || Date.now(), (isi.get(id)?.up || 0) + 1);
    const r = { id, data: data ? { ...data, up } : null, up, kotor: 1 };
    await tulis([r]); isi.set(id, r); sinkron();
  }
  function sinkron() { if (sinkronJalan) { lagi = true; return sinkronJalan; } return sinkronJalan = (async () => { do { lagi = false; await sekali(); } while (lagi && !masalah); })().finally(() => { sinkronJalan = null; lapor(); }); }
  async function sekali() {
    if (akun === LOKAL || !navigator.onLine) return; // tanpa akun tidak ada yang dikirim ke mana pun
    try {
      const { data: { session } } = await sb.auth.getSession();
      if (!session || session.user.id !== akun.id) { masalah = 'masuk'; return; }
      for (const r of kotor()) {
        const { error } = await sb.from('catatan').upsert({ user_id: akun.id, id: r.id, data: r.data, up: r.up }, { onConflict: 'user_id,id' });
        if (error) throw error;
        if (isi.get(r.id) === r) { const b = { ...r, kotor: 0 }; isi.set(r.id, b); await tulis([b]); }
      }
      let dari = kursor, berubah = false;
      for (let n = 0; ; n += 500) {
        let q = sb.from('catatan').select('id,data,up,diubah').eq('user_id', akun.id).order('diubah').order('id').range(n, n + 499);
        if (dari) q = q.gte('diubah', new Date(Date.parse(dari) - 30000).toISOString());
        const { data, error } = await q; if (error) throw error;
        const baru = data.filter(r => { const l = isi.get(r.id); return !l || r.up > l.up; }).map(r => ({ id: r.id, data: r.data, up: r.up, kotor: 0 }));
        if (baru.length) { await tulis(baru); baru.forEach(r => isi.set(r.id, r)); berubah = true; }
        if (data.length) kursor = data.at(-1).diubah;
        if (data.length < 500) break;
      }
      masalah = ''; if (berubah) kabari();
    } catch (e) { console.warn('Sinkron gagal', e?.message || e); masalah = 'jaringan'; }
  }

  window.claude = { mandiri: true, teksStatus: teks, use: async n => n === 'user' ? { id: async () => akun.id } : n === 'db' ? { collection: () => ({
    onSnapshot: f => { dengar = f; (isi.size ? Promise.resolve() : Promise.race([sinkron(), new Promise(r => setTimeout(r, 8000))])).then(kabari); return () => { dengar = null; }; },
    doc: id => ({ set: d => simpan(id, d), delete: () => simpan(id, null) }) }) } : null };

  async function masukApp(u) {
    if (u === LOKAL) akun = LOKAL; else { akun = { id: u.id, email: u.email }; localStorage.setItem(KU, JSON.stringify(akun)); } $('#masuk')?.remove(); masalah = '';
    if (mulai) return sinkron(); mulai = true;
    idb = await buka(akun.id); for (const r of await semua()) isi.set(r.id, r);
    navigator.storage?.persist?.().catch(() => {});
    const b = document.createElement('button'); b.id = 'akun'; b.textContent = 'Akun'; b.onclick = panel; $('#top').append(b);
    jalankan(); sinkron();
    setInterval(() => { if (!document.hidden) sinkron(); }, 20000);
    addEventListener('online', sinkron); addEventListener('offline', lapor);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) sinkron(); });
  }
  // Penjelasan untuk pemakai tanpa akun: tampil sekali di awal, lalu lewat tombol Akun.
  const terpasang = () => navigator.standalone || matchMedia('(display-mode:standalone)').matches;
  function info() {
    const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1), d = document.createElement('dialog'); d.className = 'kotak';
    d.innerHTML = `<h2>Jurnal ini milikmu sendiri</h2><p>Tidak perlu akun. Semua isianmu hanya tersimpan di perangkat ini, dan orang lain yang memakai link yang sama tidak bisa melihatnya.</p>${terpasang() ? '' : `<p><b>Pasang dulu sebelum mulai menulis.</b> ${ios ? 'Di Safari, ketuk tombol Bagikan, pilih Tambahkan ke Layar Utama, lalu buka dari ikonnya.' : 'Buka menu browser (⋮), pilih Tambahkan ke layar utama atau Instal aplikasi, lalu buka dari ikonnya.'}</p>`}<p>Kalau aplikasinya dihapus atau ganti HP, catatannya ikut hilang. Sesekali buka Catatan, lalu ketuk Cadangkan catatan.</p><button class="btn wine" id="a-tutup">${terpasang() ? 'Mengerti' : 'Lanjutkan'}</button><button class="txt" id="a-masuk">Aku punya akun, mau masuk</button>`;
    document.body.append(d); d.onclose = () => { d.remove(); try { localStorage.setItem(SAPA, '1'); } catch {} }; $('#a-tutup').onclick = () => d.close(); $('#a-masuk').onclick = () => { d.close(); form(); }; d.showModal();
  }
  function panel() {
    if (akun === LOKAL) return info();
    const d = document.createElement('dialog'); d.className = 'kotak'; d.innerHTML = '<h2>Akun</h2><p id="a-email"></p><p id="a-status"></p><p id="a-pesan" role="alert"></p><button class="btn wine" id="a-sinkron">Sinkronkan sekarang</button><button class="btn line" id="a-keluar">Keluar</button><button class="txt" id="a-tutup">Tutup</button>';
    document.body.append(d); $('#a-email').textContent = akun.email; $('#a-status').textContent = teks(); d.onclose = () => d.remove(); $('#a-tutup').onclick = () => d.close();
    $('#a-sinkron').onclick = async () => { await sinkron(); if (masalah === 'masuk') { d.close(); form(); } };
    let yakin = false;
    $('#a-keluar').onclick = async e => {
      e.target.disabled = true; await new Promise(r => setTimeout(r, 1000)); await sinkron(); e.target.disabled = false;
      if (kotor().length && !yakin) { yakin = true; $('#a-pesan').textContent = `${kotor().length} catatan belum tersinkron dan akan hilang dari perangkat ini. Ketuk Keluar sekali lagi kalau tetap ingin keluar.`; return; }
      await sb.auth.signOut({ scope: 'local' }).catch(() => {}); localStorage.removeItem(KU); idb.close(); indexedDB.deleteDatabase('jurnal-quran-' + akun.id); location.replace(location.pathname);
    };
    d.showModal();
  }
  const ARTI = { invalid_credentials: 'Email atau kata sandi salah.', email_not_confirmed: 'Email belum dikonfirmasi. Buka tautan di email dari Supabase dulu.', user_already_exists: 'Email ini sudah terdaftar. Coba Masuk.', weak_password: 'Kata sandi terlalu lemah.', signup_disabled: 'Pendaftaran akun baru sudah ditutup.', over_email_send_rate_limit: 'Terlalu banyak email dikirim. Coba lagi nanti.', email_address_invalid: 'Alamat email tidak valid.', same_password: 'Pakai kata sandi yang berbeda dari sebelumnya.' };
  const arti = e => ARTI[e.code] || (navigator.onLine ? 'Belum berhasil: ' + e.message : 'Tidak ada internet.');
  function form(ganti) {
    $('#masuk')?.remove(); const f = document.createElement('form'); f.id = 'masuk';
    f.innerHTML = `<div class="kotak"><img src="ikon-192.png?v=2" alt="" width="84" height="84"><h1>Jurnal Tadabbur Qur'an</h1>${ganti ? '<p>Buat kata sandi baru.</p>' : '<p>Masuk supaya catatanmu sama di iPad dan HP.</p><label>Email<input id="m-email" type="email" autocomplete="username" required></label>'}<label>Kata sandi<input id="m-sandi" type="password" minlength="8" autocomplete="${ganti ? 'new-password' : 'current-password'}" required></label><p id="m-pesan" role="alert"></p><button class="btn wine">${ganti ? 'Simpan kata sandi' : 'Masuk'}</button>${ganti ? '' : '<button type="button" class="txt" id="m-lupa">Lupa kata sandi</button>'}${!ganti && akun === LOKAL ? '<button type="button" class="btn line" id="m-tanpa">Pakai tanpa akun</button><p>Catatan yang sudah kamu tulis tanpa akun tetap tersimpan terpisah di perangkat ini.</p>' : ''}</div>`;
    document.body.append(f); const kata = t => { $('#m-pesan').textContent = t; }, alamat = location.origin + location.pathname;
    const jalan = async fn => { f.querySelectorAll('button').forEach(b => b.disabled = true); kata('Sebentar…'); try { const { data, error } = await fn(); if (error) throw error; return data; } catch (e) { kata(arti(e)); } finally { f.querySelectorAll('button').forEach(b => b.disabled = false); } };
    f.onsubmit = async e => { e.preventDefault(); const password = $('#m-sandi').value; const d = await jalan(() => ganti ? sb.auth.updateUser({ password }) : sb.auth.signInWithPassword({ email: $('#m-email').value.trim(), password })); if (d?.user) terima(d.user); };
    if (ganti) return;
    if ($('#m-tanpa')) $('#m-tanpa').onclick = () => f.remove();
    $('#m-lupa').onclick = async () => { if (!$('#m-email').reportValidity()) return; if (await jalan(() => sb.auth.resetPasswordForEmail($('#m-email').value.trim(), { redirectTo: alamat }))) kata('Kalau email ini terdaftar, tautan untuk mengganti kata sandi sudah dikirim.'); };
  }
  function terima(u) { if (mulai && u.id !== akun.id) { localStorage.setItem(KU, JSON.stringify({ id: u.id, email: u.email })); location.reload(); return; } masukApp(u); }
  const reset = /type=recovery/.test(location.hash), tokenDiUrl = /access_token=|error_code=/.test(location.hash);
  (async () => {
    if (akun && !tokenDiUrl) return masukApp(akun); // langsung buka, juga saat offline
    const { data } = await sb.auth.getSession().catch(() => ({ data: {} }));
    if (tokenDiUrl) history.replaceState(null, '', location.pathname);
    if (data?.session && reset) return form(true);
    if (data?.session) return masukApp(data.session.user);
    await masukApp(LOKAL); let sapa; try { sapa = localStorage.getItem(SAPA); } catch {} if (!sapa) info();
  })();
}
}
