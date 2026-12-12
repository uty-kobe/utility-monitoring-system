# Utility Monitoring System — Stage 3.1

Kerangka frontend awal untuk Utility Monitoring System PT Kobe Boga Utama.

## Isi project

- `index.html` — struktur halaman utama dan sidebar navigasi.
- `assets/css/style.css` — styling layout, sidebar, header, KPI cards, tabel, dan responsive layout.
- `assets/js/app.js` — navigasi antar modul dan interaksi sidebar mobile.

## Cara menjalankan lokal

1. Extract folder project.
2. Buka `index.html` menggunakan browser.
3. Untuk workflow pengembangan, buka folder ini menggunakan VS Code.
4. Tidak ada koneksi Supabase pada tahap ini.

## Cara upload ke GitHub

1. Buka repository `uty-kobe/utility-monitoring-system`.
2. Upload `index.html`, folder `assets/`, dan `README.md` ke root repository.
3. Commit perubahan ke branch `main`.

## Aktifkan GitHub Pages

1. Repository → Settings → Pages.
2. Pada Build and deployment, pilih Deploy from a branch.
3. Pilih branch `main` dan folder `/ (root)`.
4. Save.
5. Tunggu deployment selesai, lalu buka URL GitHub Pages yang ditampilkan GitHub.

## Catatan

Ini masih UI scaffold. Data KPI, grafik, login, filter, import Excel, export Excel, dan koneksi Supabase belum diaktifkan. Jangan memasukkan credential Supabase ke file frontend. Integrasi akan dilakukan pada tahap terpisah setelah struktur UI diverifikasi.
