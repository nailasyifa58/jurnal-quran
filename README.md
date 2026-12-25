# Jurnal Tadabbur Qur'an

Aplikasi web jurnal Al-Qur'an per ayat. Bisa diketik atau ditulis dengan pencil, dipasang di Layar Utama, dibuka offline, dan disinkronkan antarperangkat.

## Memasang

1. **Supabase**: buat proyek gratis, buka *SQL Editor*, lalu jalankan isi `supabase.sql`.
2. Isi `konfigurasi.js` dengan *Project URL* dan kunci **publishable** (atau *anon*). Kunci *secret* / *service_role* tidak boleh ditaruh di sini.
3. **GitHub Pages**: *Settings > Pages > Deploy from a branch > main / (root)*.
4. Di Supabase, *Authentication > URL Configuration*, isi *Site URL* dan *Redirect URLs* dengan alamat GitHub Pages.
5. Matikan pendaftaran baru di *Authentication > Sign In / Providers* (*Allow new users to sign up*).
6. Aplikasi bisa langsung dipakai tanpa akun; catatannya hanya ada di perangkat itu. Untuk sinkron antarperangkat, buat akun di *Authentication > Users > Add user*, lalu masuk lewat tombol **Akun**.

## Berkas

- `app.js` halaman dan alat tulis, `awan.js` login dan sinkronisasi, `sw.js` mode offline
- `isi.js` daftar surat, ayat pilihan, dan pertanyaan; `data/` ayat, terjemahan, dan tafsir

Kalau berkas inti berubah, versi baru terambil saat dibuka dengan internet.

## Sumber

Teks ayat, terjemahan, dan tafsir: Kementerian Agama RI, melalui paket npm `quran-kemenag`. Sinkronisasi memakai `@supabase/supabase-js` (MIT, lihat `supabase.LICENSE.txt`). Huruf ayat (`huruf-ayat.woff2`): Scheherazade New dari SIL International, lisensi SIL Open Font License 1.1.
