<div align="center">

#  Garut.Atlas

**Katalog Interaktif Destinasi Wisata, Kuliner, Rute & Kalkulator Perjalanan Kabupaten Garut**

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Deployed on Vercel](https://img.shields.io/badge/Vercel-Live_Demo-000000?style=for-the-badge&logo=vercel)](https://NAMA-PROYEK-KAMU.vercel.app)

[🌐 Kunjungi Live Website](https://garut-atlas.vercel.app) 

</div>

---

## 📖 Tentang Proyek

**Garut.Atlas** adalah aplikasi web modern berbasis **Next.js** dan **TypeScript** yang dirancang sebagai panduan eksplorasi digital untuk wisata alam, cagar budaya, hingga kuliner legendaris di Kabupaten Garut, Jawa Barat. 

Aplikasi ini menggabungkan antarmuka visual bergaya editorial (*3D Perspective Carousel*) dengan utilitas perencanaan perjalanan praktis—mulai dari estimasi anggaran rombongan, panduan cuaca mikro, hingga berbagi *itinerary* langsung ke WhatsApp.

---

## ✨ Fitur Utama

| Fitur | Deskripsi |
| :--- | :--- |
| 🎠 **3D Perspective Carousel** | Eksplorasi destinasi unggulan (Talaga Bodas, Gunung Papandayan, Pantai Santolo, Situ Bagendit, Candi Cangkuang) dengan transisi animasi halus dan latar belakang dinamis. |
| 🧭 **Filter Skenario Perjalanan** | Penyaringan destinasi berdasarkan gaya perjalanan: **One-Day Trip**, **Camping & Pendakian**, dan **Lintas Selatan**. |
| 📸 **Galeri Multi-Foto Interaktif** | Tampilan pratinjau berbagai sudut lokasi lengkap dengan *thumbnail strip*, keterangan foto, dan navigasi *keyboard* (`←` / `→`). |
| 🎒 **Cuaca Mikro & Travel Checklist** | Informasi suhu rata-rata tiap medan beserta daftar perlengkapan bawaan interaktif yang tersimpan otomatis di peramban. |
| 💰 **Itinerary Builder & Kalkulator Biaya** | Perhitungan otomatis estimasi tiket masuk, estimasi BBM & parkir berdasarkan titik keberangkatan (Garut Kota / Bandung), alokasi oleh-oleh, hingga pembagian patungan per orang. |
| 📲 **Salin & Bagikan ke WhatsApp** | Ekspor ringkasan jadwal perjalanan, tautan Google Maps, dan rincian anggaran dalam format pesan siap kirim ke grup WhatsApp. |
| 🔍 **Pencarian Cepat (`Ctrl + K`)** | Pencarian instan untuk menemukan nama destinasi, kecamatan, hingga rekomendasi kuliner dan oleh-oleh khas Garut. |
| 🗺️ **Panduan Rute & Kondisi Medan** | Informasi rute lengkap dari Alun-Alun Garut Kota maupun Tol Cileunyi (Bandung), catatan kondisi jalan, serta tautan langsung ke Google Maps. |

---

## 🛠️ Teknologi yang Digunakan

* **Framework:** Next.js (App Router) & React
* **Bahasa Pemrograman:** TypeScript
* **Styling:** Tailwind CSS & shadcn/ui
* **Animasi:** Motion (`motion/react`)
* **Ikon:** Lucide React
* **Penyimpanan Lokal:** Browser `localStorage` (untuk menyimpan daftar rencana perjalanan & status *checklist* perlengkapan)
* **Deployment:** Vercel Cloud Platform

---

## 📂 Struktur Proyek

```text
├── public/
│   └── images/              # Aset foto utama & galeri destinasi wisata Garut
├── src/
│   ├── app/
│   │   ├── globals.css      # Konfigurasi gaya global & Tailwind CSS
│   │   ├── layout.tsx       # Root layout & metadata aplikasi
│   │   └── page.tsx         # Komponen utama katalog, modal detail, pencarian & itinerary builder
│   └── components/
│       └── ui/              # Komponen antarmuka reusable (Button, dll.)
├── package.json
└── tsconfig.json
