<div align="center">
  <img src="./public/assets/docs/pilar-showcase.png" alt="Pilar - Revolusi Pembelajaran STEM untuk Generasi Muda" width="850"/>

  <br/><br/>

  [![GitHub](https://img.shields.io/badge/GitHub-mapleury%2Fpilar-3B5BDB?style=for-the-badge&logo=github&logoColor=white)](https://github.com/mapleury/pilar)
  [![Next.js](https://img.shields.io/badge/Next.js-14.2-0F172A?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
  [![Three.js](https://img.shields.io/badge/Three.js-R3F-F97316?style=for-the-badge&logo=three.js&logoColor=white)](https://threejs.org/)
  [![License](https://img.shields.io/badge/License-MIT-10B981?style=for-the-badge)](LICENSE)

  **Submission for Lomba Clean Code (DevTalks by INFORMIND FEST 2026) — HIMAIF UNIBI**

  *Tema: "Compile Your Future, Deploy Your Impact" · Subtema: STEM*

  **By Tim CEO, CTO, CMO**

</div>

---

## Daftar Isi

- [Tim Developer](#tim-developer)
- [Tentang Proyek](#tentang-proyek)
- [Fitur Unggulan](#fitur-unggulan)
- [Demo & Screenshot](#demo--screenshot)
- [Teknologi](#teknologi)
- [Arsitektur Sistem & Prinsip Clean Code](#arsitektur-sistem--prinsip-clean-code)
- [Instalasi & Setup](#instalasi--setup)
- [Penggunaan & Akun Demo](#penggunaan--akun-demo)
- [Pembagian Tugas Tim](#pembagian-tugas-tim)
- [Lisensi](#lisensi)

---

## Tim Developer

| Nama | Peran | GitHub |
|------|-------|--------|
| **Quan** | Frontend Developer & Landing / Dashboard Experience | [@mapleury](https://github.com/mapleury) |
| **Syakir** | Frontend Developer, Auth, Data Services, Admin & 2D UI | [@syakirahh8](https://github.com/syakirahh8) |
| **Nael** | 3D Graphics Engineer, STEM Labs & Game-Based Learning | [@nnaelmuna](https://github.com/nnaelmuna) |

---

## Tentang Proyek

<div align="center">
  <img src="./public/assets/docs/pilar-banner.png" alt="Pilar Banner" width="820"/>
</div>

### Latar Belakang

Pembelajaran bidang Sains, Teknologi, dan Matematika (STEM) di Indonesia menghadapi tantangan kritis. Berdasarkan laporan **OECD PISA** serta evaluasi asesmen nasional Kemendikbudristek, sebanyak **83,07% siswa Indonesia** belum mencapai tingkat kemahiran minimum (Level 2) pada bidang matematika, dan **63,2% siswa** belum mencapai kompetensi dasar pada bidang sains.

| Bidang Literasi | Skor Indonesia | Rata-rata OECD | Selisih Capaian |
|-----------------|----------------|----------------|-----------------|
| **Matematika** | 364 | 463 | 99 poin |
| **Sains** | 389 | 482 | 93 poin |
| **Membaca** | 365 | 461 | 96 poin |

Secara mendasar, terdapat tiga akar masalah utama yang dihadapi siswa SMA/SMK—terlebih dengan hadirnya kebijakan **Tes Kemampuan Akademik (TKA) 2026** bagi 3,49 juta pelajar menengah:
1. **Abstraksi Konsep yang Statis:** Materi seperti bangun ruang dimensi tiga, vektor gaya, gerak parabola, dan geometri molekul VSEPR masih terbatas pada teks dan gambar 2D.
2. **Keterbatasan Akses Laboratorium Eksperimen:** Keterbatasan alat praktikum, durasi jam pelajaran, dan faktor keselamatan membuat siswa jarang bereksperimen variabel secara bebas.
3. **Ketiadaan Pemetaan Kelemahan Belajar Terarah:** Siswa sering berlatih soal secara acak tanpa mengetahui bab mana yang paling membutuhkan remedial.

### Solusi yang Ditawarkan

**Pilar** hadir sebagai platform pembelajaran STEM interaktif berbasis web (3D + 2D) yang dapat diakses langsung melalui peramban tanpa instalasi tambahan. Pilar menggabungkan **Dasbor Tata Surya 3D**, **Laboratorium Simulasi Virtual (Matematika, Fisika, Kimia)**, **Pembelajaran Berbasis Gim Edukasi**, **Pustaka Rumus & Video**, **Analitik Progres + Deteksi Topik Lemah Otomatis**, **Komunitas Diskusi**, **Kalkulator Ilmiah STEM Global**, hingga **Dasbor Admin** dalam satu ekosistem terpadu.

### Tujuan & Target Pengguna

- **Tujuan Utama:** Mengubah konsep sains abstrak menjadi pengalaman visual 3D yang bisa dimanipulasi secara langsung sekaligus mempersiapkan siswa menghadapi TKA secara terukur.
- **Target Pengguna:**
  - **Siswa SMA/SMK (Usia 15–18 tahun):** Khususnya kelas XI dan XII yang memperdalam Matematika, Fisika, Kimia, serta mempersiapkan TKA.
  - **Admin & Pengelola Pembelajaran:** Memantau akurasi kelas, mendeteksi topik remedial (`< 70%`), mengelola akun siswa, memperbarui pustaka rumus/video, dan menyusun bank kuis TKA.

---

## Fitur Unggulan

### Fitur Utama

| Fitur | Deskripsi | Keunggulan |
|-------|-----------|------------|
| **Dasbor Tata Surya 3D & Pohon Produktivitas** | Navigasi belajar interaktif berbentuk tata surya 3D (Planet Matematika, Fisika, Kimia) lengkap dengan pulau & pohon produktivitas 3D. | Progres, XP, streak, misi harian, dan hitung mundur TKA (`H-...`) tersinkronisasi per akun. |
| **Laboratorium Simulasi STEM 3D** | Visualisasi 3D real-time untuk Dimensi Tiga, Aljabar, Trigonometri, Kinematika, Dinamika, Fluida, Listrik, hingga Molekul VSEPR. | Siswa dapat memutar objek 3D dan mengubah parameter variabel secara langsung di browser. |
| **Pembelajaran Berbasis Gim Edukasi** | 5 mini-game interaktif (*Math Puzzle*, *Physics Challenge*, *Molecule Builder*, *Timed Mission*, *Boss Challenge*). | Mengurangi kejenuhan dan meningkatkan retensi konsep melalui tantangan interaktif. |
| **Analitik Progres & Deteksi Topik Lemah** | Halaman `/riwayat` dengan grafik Recharts yang menggabungkan modul 3D dibuka, skor kuis, dan video ditonton per akun. | Otomatis menandai topik dengan akurasi `< 70%` dan memberi rekomendasi belajar terarah. |
| **Dasbor Admin & Bank Kuis TKA** | Halaman `/admin` khusus peran `admin` untuk kelola siswa, analitik remedial kelas, CRUD rumus & video YouTube, serta paket kuis TKA. | Perubahan rumus, video, dan paket kuis `Aktif` langsung tersinkronisasi ke halaman siswa. |

### Fitur Pendukung

- **Pustaka Rumus & Video (`/rumus-video`)** — 15+ rumus inti SMA/TKA (pencarian real-time, filter mapel, salin rumus, bookmark per akun) + katalog video pembelajaran YouTube (`youtube-nocookie`) dengan status `Sudah Ditonton`.
- **Komunitas Diskusi (`/komunitas`)** — Tata letak kanal bergaya Discord bertema terang (*Info & Admin* khusus pengumuman/tantangan admin, serta *Forum Pelajar* untuk tanya jawab & balasan thread inline).
- **Kalkulator Ilmiah STEM Global** — Tombol mengambang di seluruh aplikasi dengan parser matematika aman (`safeMathEval.ts`, **tanpa `eval()`**) mendukung `sin`, `cos`, `tan`, `log`, `√`, `^`, `π`, dan salin hasil 1-klik.
- **Profil, Target TKA & Aksesibilitas (`/pengaturan`)** — Pengaturan sadar peran (Pelajar vs Admin), pengingat belajar, serta aksesibilitas live (*Ukuran Teks*, *Kurangi Animasi*, *Kontras Tinggi*).

---

## Demo & Screenshot

### Video Demo

📹 **Video Demo:** `[Tambahkan Link Video Demo YouTube di sini]`

### Preview Utama

<div align="center">
  <img src="./public/assets/docs/pilar-showcase.png" alt="Preview Pilar" width="100%"/>
  <p><em>Showcase Pilar — Eksplorasi STEM 3D, Dasbor Progres, dan Persiapan TKA</em></p>
</div>

---

## Teknologi

### Tech Stack

#### Frontend & 3D Graphics
```
Framework    : Next.js 14 (App Router) + React 18 + TypeScript 5.5
Styling & UI : Tailwind CSS + Design System Frosted-Glass Kustom
Animasi      : Framer Motion (dengan dukungan prefers-reduced-motion)
Grafis 3D    : Three.js + React Three Fiber (@react-three/fiber) + @react-three/drei + OGL + Postprocessing
Visualisasi  : Recharts (Grafik akurasi per mata pelajaran & analitik kelas)
Icons        : lucide-react
```

#### State, Penyimpanan & Pengujian
```
State & Auth : React Context (AuthContext) + Custom Hooks per fitur
Persistence  : LocalStorage & SessionStorage terisolasi di lapisan service (src/services/)
Testing      : Node Test Runner + tsx (npm test) & TypeScript Strict Check (npm run typecheck)
```

### Dependencies Utama

```json
{
  "dependencies": {
    "next": "14.2.15",
    "react": "18.3.1",
    "react-dom": "18.3.1",
    "three": "0.169.0",
    "@react-three/fiber": "8.17.10",
    "@react-three/drei": "9.114.3",
    "ogl": "^1.0.11",
    "postprocessing": "^6.39.7",
    "framer-motion": "11.11.9",
    "recharts": "^3.11.3",
    "lucide-react": "^1.96.0"
  }
}
```

---

## Arsitektur Sistem & Prinsip Clean Code

### Aliran Data & Arsitektur Modular

```
[Browser / Next.js App Router]
        │
        ├── UI Pages & Components (app/*, src/features/*/components/*)
        │         └── Memanggil Custom Hooks (useAuthForm, useLearningResources, useCommunity, useProgressAnalytics, useAdminDashboard)
        │
        ├── State & Context (src/features/auth/context/AuthContext.tsx)
        │
        ├── Service Layer (src/services/*)  ──►  LocalStorage / SessionStorage (per user.id)
        │         ├── authService.ts & authStorage.ts
        │         ├── profileService.ts & missionService.ts
        │         ├── learningResourceService.ts (Rumus & Video CRUD)
        │         ├── analyticsService.ts (Sinkron Lab 3D + Kuis + Video)
        │         ├── communityService.ts & adminService.ts
        │
        └── 3D STEM Engine (components/viz/*, components/games/*, lib/*)
```

### Penerapan Prinsip Clean Code

1. **Zero Manipulation & Strict Type Safety:** 100% TypeScript strict mode (`tsc --noEmit` 0 error), tanpa `any`, tanpa `@ts-ignore` / `eslint-disable`, dan kalkulator ilmiah menggunakan parser *recursive-descent* murni (`safeMathEval.ts`) tanpa `eval()`.
2. **Separation of Concerns & Low Coupling:** Seluruh akses `localStorage`/`sessionStorage` diisolasi di lapisan `src/services/`; komponen `.tsx` tetap bersih dan siap disambungkan ke REST/GraphQL API backend di masa depan tanpa mengubah UI.
3. **DRY (Don't Repeat Yourself):** Primitif UI reusable (`GlassCard`, `Button`, `FormInput`, `Badge`, `SelectableChip`, `SubjectAccuracyChart`, `MotionPrimitives`) dan layout bersama (`AuthSplitLayout`, `AuthCenteredLayout`, `Shell`) dipakai ulang lintas fitur.
4. **Low Cyclomatic Complexity:** Validasi formulir, kalkulasi analitik, dan event handler menerapkan *early return* serta *object lookup map* untuk menjaga keterbacaan kode.
5. **Semantic HTML & Aksesibilitas:** Menggunakan `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<table>` dengan `scope="col"`, `role="tablist"`, `aria-label`, serta dukungan kontras tinggi & *reduced motion*.

### Struktur Folder

```
pilar/
├── app/                         # Next.js App Router routes (/, /masuk, /daftar, /dasbor, /rumus-video, /riwayat, /komunitas, /pengaturan, /admin)
├── components/                  # Shell navigasi, 3D Explorer, Laboratorium 3D (viz/), & Mini-Games (games/)
├── lib/                         # Engine matematika, fisika, molekul kimia, kisi-kisi TKA, & gamifikasi
├── public/assets/               # Logo Pilar & aset dokumentasi
├── src/
│   ├── components/
│   │   ├── ui/                  # Primitif UI reusable (GlassCard, Button, FormInput, SubjectAccuracyChart, MotionPrimitives)
│   │   └── illustrations/       # Ilustrasi vektor inline SVG
│   ├── data/                    # Dataset kurasi rumus, video, kanal komunitas, paket kuis, & kalkulator
│   ├── features/                # Modul fitur (landing, auth, dashboard, resources, analytics, community, profile, admin, calculator)
│   ├── services/                # Lapisan abstraksi data & penyimpanan persisten per akun
│   ├── types/                   # Definisi tipe TypeScript terpusat
│   └── utils/                   # Pure utilities (validation, analyticsCalculations, safeMathEval)
└── tests/                       # Unit test integritas konten, matematika, fisika, molekul, & gamifikasi
```

---

## Instalasi & Setup

### Prerequisites

- **Node.js** v18.x atau lebih tinggi
- **npm** v9+
- **Git**

### Langkah Instalasi

```bash
# 1. Clone repository
git clone https://github.com/mapleury/pilar.git
cd pilar

# 2. Install dependencies
npm install

# 3. Jalankan development server
npm run dev
```

Aplikasi akan berjalan di **`http://localhost:3000`**.

---

## Penggunaan & Akun Demo

### Perintah yang Tersedia

```bash
npm run dev        # Menjalankan mode pengembangan (http://localhost:3000)
npm run build      # Kompilasi production build Next.js
npm run start      # Menjalankan server production (disarankan saat demo juri)
npm run typecheck  # Validasi tipe TypeScript ketat (tsc --noEmit)
npm test           # Menjalankan suite unit test
```

### Akun Demo Siap Pakai (Auto-Seeded)

| Peran | Email | Kata Sandi | Akses Utama |
|-------|-------|------------|-------------|
| **Pelajar (Demo)** | `pelajar@pilar.id` | `pilar1234` | Dasbor 3D, Lab Simulasi, Game, Rumus & Video, Riwayat, Komunitas, Pengaturan |
| **Admin** | `admin@pilar.id` | `admin1234` | Dasbor Admin (`/admin`), Kelola Siswa & Remedial, CRUD Rumus/Video & Bank Kuis TKA, Pengumuman Komunitas |

> Kamu juga dapat mendaftarkan akun baru melalui `/daftar` — akun baru otomatis dimulai dari progres bersih (`0%`) dan bertumbuh secara real-time setiap kali membuka lab 3D, menonton video, mencentang misi harian, atau menyelesaikan kuis.

---

## Pembagian Tugas Tim

| Anggota | Tanggung Jawab Utama |
|---------|----------------------|
| **Quan** | Landing Page interaktif, visual hero/shader, pengalaman beranda & dokumentasi |
| **Syakir** | Autentikasi & Onboarding, Data Services per akun, Pustaka Rumus & Video, Riwayat & Analitik Progres, Komunitas, Profil & Pengaturan, Dasbor Admin, Kalkulator Ilmiah STEM, & 2D UI Polish |
| **Nael** | Dasbor Tata Surya 3D, Pohon & Pulau Produktivitas 3D, Laboratorium Simulasi 3D (Matematika, Fisika, Kimia), Game-Based Learning, & Engine Kuis / Gamifikasi |

---

## Lisensi

Proyek ini dilisensikan di bawah [MIT License](LICENSE).

---

<div align="center">

  **Made proudly by Tim CEO, CTO, CMO for Lomba Clean Code (DevTalks by INFORMIND FEST 2026) — HIMAIF UNIBI**

</div>
