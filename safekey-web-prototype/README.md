# SAFEKEY — Safety Alert for Emergencies Keychain (Website Prototype)

Prototype website interaktif 5 halaman untuk perangkat keselamatan portabel **SAFEKEY (Safety Alert for Emergencies Keychain)** dengan dukungan bahasa **Indonesia (ID)** dan **Inggris (EN)**, Simulator SOS real-time, serta Pusat Log dan Laporan Investigasi terintegrasi AI (`DEMO AI` + siap koneksi backend API).

## Fitur Utama
1. **Beranda (Home)** — Hero visual produk, 4 keunggulan utama, pengenalan cara kerja, dan CTA interaktif.
2. **Fitur & Spesifikasi (Features & Specifications)** — 5 fitur unggulan, diagram komponen interaktif 6 titik, tabel spesifikasi teknis (baterai kancing, ± 120 dB, 2 LED putih, ± 28 g), dan dimensi tampak depan/samping/belakang.
3. **Galeri (Gallery)** — 3 varian warna (Charcoal Orange, Teal Mint, Coral Pink), 4 tampilan detail, 2 foto penggunaan harian, serta Lightbox + zoom + navigasi keyboard.
4. **Simulator Alat (Device Simulator)** — Tombol SOS interaktif (LED berkedip, audio Web Audio API dengan kontrol speaker), peta skematis internal simulasi (non-GPS), alur respons operator (*Acknowledge → Kirim Petugas → Selesaikan Kasus & Log*), dan sinkronisasi otomatis ke Pusat Log.
5. **Pusat Log & Laporan Investigasi (AI-Powered)** — KPI real-time, grafik Chart.js berbasis data aktual, pencarian/filter/sort/paginasi, detail kronologi, **AI Investigation Assistant (DEMO)**, generator laporan investigasi yang dapat diedit/disalin/diunduh/dicetak PDF, ekspor CSV, serta **AI Chat Assistant**.

## 1. Persyaratan Awal
- Node.js v18+ dan npm v9+
- Akun GitHub (untuk menyimpan repository)
- Akun platform hosting seperti **Vercel** atau **Netlify**

## 2. Menjalankan Proyek Secara Lokal
```bash
npm install
npm run dev
```
Untuk menguji production build secara lokal:
```bash
npm run build
npm run preview
```

## 3. Membuat Repository GitHub & Mengunggah Source Code
```bash
git init
git add .
git commit -m "Initial commit: SAFEKEY interactive web prototype"
git branch -M main
git remote add origin https://github.com/<username>/safekey-web-prototype.git
git push -u origin main
```

## 4. Deployment Melalui "Import Git Repository" (Vercel / Netlify)
1. Buka dashboard **Vercel** (`vercel.com/new`) atau **Netlify** (`app.netlify.com`).
2. Pilih **Import Git Repository** dan hubungkan akun GitHub Anda.
3. Pilih repository `safekey-web-prototype`.
4. Pastikan konfigurasi build berikut terdeteksi (atau isi manual jika tidak otomatis):
   - **Framework Preset:** `Vite`
   - **Install Command:** `npm install`
   - **Build Command:** `npm run build`
   - **Output / Publish Directory:** `dist`
5. *(Opsional)* Tambahkan Environment Variables di menu pengaturan proyek jika ingin menghubungkan backend AI nyata:
   - `VITE_AI_API_ENDPOINT` = URL endpoint backend AI proxy Anda (kosongkan untuk mode **DEMO AI** bawaan).
6. Klik **Deploy**. Routing seluruh halaman dan aset `/assets/*` sudah dikonfigurasi melalui `vercel.json` dan `netlify.toml`.

## 5. Redeployment Setelah Perubahan Kode
Setiap kali Anda melakukan perubahan kode lalu `git push origin main`, platform hosting akan otomatis menjalankan build ulang dan memperbarui URL live website Anda.

## Tim Pengembang
- **Tim:** W9 Creative
- **Anggota:** Ahmad Abiyyah Izdihar - Bintang Herlis Mauludin
