# Utility Monitoring System — Stage 3.4.1

## Scope
Fondasi koneksi frontend ke Supabase. Tahap ini belum mengisi KPI atau membaca seluruh tabel monitoring.

## Perubahan
- Menambahkan Supabase JS v2 melalui CDN.
- Menambahkan `assets/js/supabase-config.js` untuk Project URL dan anon/publishable key.
- Menambahkan uji baca `master_aset` dengan `select("*").limit(1)`.
- Menampilkan status koneksi/query pada header.
- Menyimpan client pada `window.utilitySupabase` untuk integrasi tahap berikutnya.

## Setup
1. Buka `assets/js/supabase-config.js`.
2. Ganti `url` dengan Project URL Supabase.
3. Ganti `anonKey` dengan anon/publishable key.
4. Simpan dan deploy seluruh folder ke GitHub.
5. Buka dashboard melalui browser dan periksa status database di header.

Contoh konfigurasi:
- `url`: `https://<project-ref>.supabase.co`
- `anonKey`: anon/publishable key dari Supabase API settings.

## Security
- Jangan pernah memasukkan `service_role` key atau secret key ke frontend.
- RLS harus aktif dan policy `SELECT` harus sesuai role pengguna.
- Anon/publishable key memang digunakan pada frontend, tetapi bukan pengganti RLS.
- Jangan commit password database atau secret key ke GitHub.

## Cara membaca hasil uji
- `Supabase terhubung · master_aset dapat dibaca`: client berhasil membuat query dan tabel dapat dibaca dengan key/policy saat ini. Hasil sample boleh kosong jika tabel belum memiliki row.
- `Konfigurasi Supabase belum diisi`: placeholder masih ada.
- `Supabase JS gagal dimuat`: SDK CDN tidak termuat, periksa koneksi internet/CDN.
- `Koneksi/query gagal`: query tabel gagal. Periksa detail error pada Developer Tools > Console, nama tabel, key, dan policy RLS.

## Batasan tahap ini
- Belum ada login/logout UI.
- Belum ada query KPI atau agregasi monitoring.
- Belum ada penulisan data.
- Belum ada validasi mapping seluruh kolom workbook ke schema Supabase.
- Status hijau menandakan uji baca `master_aset` berhasil, bukan berarti semua tabel sudah tervalidasi.
