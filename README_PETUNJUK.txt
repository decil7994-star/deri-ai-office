DERI AI OFFICE — UPDATE 2: AI MANAGER + ARSIP HASIL KERJA

ISI PAKET
- index.html: dashboard dengan Ruang CEO + AI.
- netlify/functions/ai-manager.js: fungsi server Netlify untuk menghubungi Gemini.
- netlify.toml: konfigurasi Netlify Functions.

FITUR
1. CEO dapat memilih AI Manager atau salah satu dari 7 peran karyawan.
2. Instruksi dikirim ke Gemini 2.5 Flash melalui Netlify Function.
3. Hasil AI dapat disimpan ke Arsip Hasil Kerja pada browser/perangkat yang digunakan.
4. Hasil AI dapat dibuat menjadi tugas pemeriksaan CEO berstatus Menunggu.
5. Tugas dan arsip disimpan secara lokal pada browser/perangkat, bukan database bersama.

DEPLOY
1. Ekstrak seluruh ZIP.
2. Deploy folder DERI_AI_OFFICE_UPDATE ke situs Netlify dengan metode yang mendukung Netlify Functions, atau unggah ke repository GitHub yang terhubung ke situs Netlify.
3. Pastikan environment variable GEMINI_API_KEY tersedia untuk Functions/Runtime pada konteks deploy Production. Jangan menaruh API key di index.html.
4. Jalankan deploy dan tunggu status Published.
5. Buka situs dan uji Ruang CEO + AI.

CATATAN BATASAN
- Arsip hasil kerja dan tugas hanya tersimpan di browser/perangkat yang digunakan.
- AI hanya bekerja saat CEO mengirim instruksi; belum ada pekerja otonom yang berjalan sendiri di latar belakang.
- Belum ada pembuatan file gambar/video, render video, posting otomatis, database bersama, atau operasi 24 jam.
- Semua publikasi wajib menunggu persetujuan CEO Deri.
