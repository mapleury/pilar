import type {
  FooterColumn,
  FormulaPreviewItem,
  HeroStatItem,
  HeroSubjectKey,
  HeroSubjectPreview,
  HighlightItem,
  NavLinkItem,
  StudyDayMetric,
  SubjectProgressItem,
  WhyUsItem,
} from "../types/landing";

export const NAV_LINKS: NavLinkItem[] = [
  { label: "Tentang", href: "#tentang", sectionId: "tentang" },
  { label: "Keunggulan", href: "#keunggulan", sectionId: "keunggulan" },
  { label: "Fitur", href: "#fitur", sectionId: "fitur" },
];

export const HERO_STATS: HeroStatItem[] = [
  { value: "3D", label: "Lab Interaktif" },
  { value: "3 Mapel", label: "Mat, Fis, Kim" },
  { value: "TKA", label: "Sesuai Kisi-Kisi" },
  { value: "50+", label: "Simulasi & Rumus" },
  { value: "Gratis", label: "Akses Pelajar" },
];

export const HERO_SUBJECT_PREVIEWS: Record<HeroSubjectKey, HeroSubjectPreview> = {
  Matematika: {
    key: "Matematika",
    topic: "Dimensi Tiga & Jarak Bidang",
    summary: "Putar kubus dan lihat proyeksi garis tegak lurus secara langsung.",
    metric: "12 modul aktif",
  },
  Fisika: {
    key: "Fisika",
    topic: "Kinematika & Gerak Parabola",
    summary: "Ubah sudut elevasi serta kecepatan awal untuk melihat lintasan benda.",
    metric: "10 simulasi aktif",
  },
  Kimia: {
    key: "Kimia",
    topic: "Geometri Molekul VSEPR",
    summary: "Amati sudut ikatan tetrahedral 109,5° dan pasangan elektron bebas.",
    metric: "8 lab molekul",
  },
};

export const HIGHLIGHTS_ITEMS: HighlightItem[] = [
  { id: "lab-3d", label: "Visualisasi 3D Real-time", iconName: "box" },
  { id: "tka-ready", label: "Latihan Berbasis Kisi TKA", iconName: "target" },
  { id: "bank-rumus", label: "Bank Rumus & Video Ringkas", iconName: "book" },
  { id: "adaptif", label: "Jalur Belajar Bertahap", iconName: "sparkles" },
];

export const WHY_US_ITEMS: WhyUsItem[] = [
  {
    id: "visual-3d",
    title: "Paham Konsep Lewat 3D",
    description:
      "Putar bangun ruang, amati gaya fisika, dan jelajahi struktur molekul agar rumus tidak sekadar dihafal.",
    iconName: "cube",
    accentTone: "blue",
  },
  {
    id: "terarah-tka",
    title: "Terarah untuk Target TKA",
    description:
      "Materi dan latihan disusun mengikuti pemetaan kompetensi TKA SMA/SMK dengan pembahasan langkah demi langkah.",
    iconName: "compass",
    accentTone: "orange",
  },
  {
    id: "progres-terukur",
    title: "Progres Belajar Terukur",
    description:
      "Pantau konsistensi harian, akurasi per topik, dan pertumbuhan pohon produktivitas untuk menjaga ritme belajar.",
    iconName: "trending",
    accentTone: "emerald",
  },
];

export const SUBJECT_PROGRESS: SubjectProgressItem[] = [
  {
    name: "Matematika",
    progress: 58,
    topicCount: "12 Modul 3D",
    barClass: "bg-[#3B5BDB]",
    chapters: ["Dimensi Tiga", "Fungsi Kuadrat", "Barisan & Deret"],
  },
  {
    name: "Fisika",
    progress: 83,
    topicCount: "10 Simulasi",
    barClass: "bg-[#F97316]",
    chapters: ["Gerak Parabola", "Dinamika Newton", "Gelombang & Optik"],
  },
  {
    name: "Kimia",
    progress: 80,
    topicCount: "8 Lab Molekul",
    barClass: "bg-emerald-500",
    chapters: ["Geometri VSEPR", "Ikatan Kovalen", "Stoikiometri"],
  },
];

export const FORMULA_PREVIEWS: FormulaPreviewItem[] = [
  {
    id: "f-1",
    title: "Gerak Parabola & Vektor",
    category: "Fisika",
    formula: "h = (v₀² sin²θ) / 2g",
    duration: "4 mnt",
  },
  {
    id: "f-2",
    title: "Dimensi Tiga & Jarak Titik",
    category: "Matematika",
    formula: "d = √((x₂-x₁)² + (y₂-y₁)²)",
    duration: "5 mnt",
  },
  {
    id: "f-3",
    title: "Geometri Molekul VSEPR",
    category: "Kimia",
    formula: "AX₄ · Tetrahedral 109.5°",
    duration: "3 mnt",
  },
  {
    id: "f-4",
    title: "Hukum II Newton",
    category: "Fisika",
    formula: "ΣF = m · a",
    duration: "3 mnt",
  },
  {
    id: "f-5",
    title: "Deret Aritmetika",
    category: "Matematika",
    formula: "Sn = (n / 2)(2a + (n-1)b)",
    duration: "4 mnt",
  },
  {
    id: "f-6",
    title: "Persamaan Gas Ideal",
    category: "Kimia",
    formula: "P · V = n · R · T",
    duration: "4 mnt",
  },
];

export const WEEKLY_STUDY_DATA: StudyDayMetric[] = [
  { day: "Sen", minutes: 30, heightPercent: 48 },
  { day: "Sel", minutes: 45, heightPercent: 72 },
  { day: "Rab", minutes: 25, heightPercent: 40 },
  { day: "Kam", minutes: 55, heightPercent: 88 },
  { day: "Jum", minutes: 40, heightPercent: 64 },
  { day: "Sab", minutes: 60, heightPercent: 96, isToday: true },
  { day: "Min", minutes: 35, heightPercent: 56 },
];

export const MONTHLY_STUDY_DATA: StudyDayMetric[] = [
  { day: "M1", minutes: 165, heightPercent: 68 },
  { day: "M2", minutes: 210, heightPercent: 86 },
  { day: "M3", minutes: 180, heightPercent: 74 },
  { day: "M4", minutes: 240, heightPercent: 96, isToday: true },
];

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: "Platform",
    links: [
      { label: "Dunia 3D Mapel", href: "/dasbor" },
      { label: "Bank Rumus & Video", href: "#fitur" },
      { label: "Pohon Produktivitas", href: "#fitur" },
    ],
  },
  {
    heading: "Mata Pelajaran",
    links: [
      { label: "Matematika", href: "/dasbor" },
      { label: "Fisika", href: "/dasbor" },
      { label: "Kimia", href: "/dasbor" },
    ],
  },
  {
    heading: "Akun",
    links: [
      { label: "Masuk", href: "/masuk" },
      { label: "Daftar Gratis", href: "/daftar" },
      { label: "Atur Ulang Sandi", href: "/lupa-kata-sandi" },
    ],
  },
];
