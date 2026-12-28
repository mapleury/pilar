import type {
  ChannelCategory,
  CommunityChannel,
  CommunityPost,
} from "../types/community";

export const CHANNEL_CATEGORY_LABELS: Record<ChannelCategory, string> = {
  "admin-only": "INFO & ADMIN",
  "student-forum": "FORUM PELAJAR",
};

export const COMMUNITY_CHANNELS: CommunityChannel[] = [
  {
    id: "pengumuman",
    name: "pengumuman",
    description: "Pengumuman resmi & jadwal simulasi TKA Pilar.",
    category: "admin-only",
  },
  {
    id: "tantangan-mingguan",
    name: "tantangan-mingguan",
    description: "Misi dan tantangan belajar mingguan dari tim Pilar.",
    category: "admin-only",
  },
  {
    id: "matematika",
    name: "matematika",
    description: "Diskusi konsep, dimensi tiga, dan tanya soal Matematika.",
    category: "student-forum",
  },
  {
    id: "fisika",
    name: "fisika",
    description: "Bahas kinematika, dinamika, listrik, dan simulasi Fisika.",
    category: "student-forum",
  },
  {
    id: "kimia",
    name: "kimia",
    description: "Tanya jawab stoikiometri, VSEPR, asam basa, dan termokimia.",
    category: "student-forum",
  },
  {
    id: "persiapan-tka",
    name: "persiapan-tka",
    description: "Strategi belajar, manajemen waktu, dan bahas soal TKA.",
    category: "student-forum",
  },
];

export const SEED_COMMUNITY_POSTS: CommunityPost[] = [
  {
    id: "post-ann-1",
    channelId: "pengumuman",
    authorId: "usr-admin-pilar",
    authorName: "Admin Pilar",
    authorRole: "admin",
    content:
      "Simulasi TKA Saintek gelombang 1 dibuka mulai Senin pukul 08.00 WIB. Pastikan target tanggal TKA sudah diatur di halaman Pengaturan agar pengingat aktif.",
    createdAt: "2026-12-26T08:00:00.000Z",
    replies: [],
  },
  {
    id: "post-ann-2",
    channelId: "pengumuman",
    authorId: "usr-admin-pilar",
    authorName: "Admin Pilar",
    authorRole: "admin",
    content:
      "Pustaka Rumus & Video kini sudah bisa diakses langsung dari menu samping. Gunakan fitur Tersimpan untuk menandai rumus penting sebelum latihan.",
    createdAt: "2026-12-27T07:30:00.000Z",
    replies: [],
  },
  {
    id: "post-chal-1",
    channelId: "tantangan-mingguan",
    authorId: "usr-admin-pilar",
    authorName: "Admin Pilar",
    authorRole: "admin",
    content:
      "Tantangan Pekan Ini: Selesaikan minimal 1 kuis Dimensi Tiga dan eksplorasi Lab 3D Geometri Molekul VSEPR dengan akurasi di atas 80%.",
    createdAt: "2026-12-27T08:15:00.000Z",
    replies: [],
  },
  {
    id: "post-mat-1",
    channelId: "matematika",
    authorId: "usr-seed-1",
    authorName: "Raka Mahendra",
    authorRole: "student",
    content:
      "Teman-teman, cara paling cepat membedakan proyeksi titik ke bidang vs titik ke garis di kubus ABCD.EFGH itu gimana ya? Kadang masih ketukar sudut sikunya.",
    createdAt: "2026-12-27T09:10:00.000Z",
    replies: [
      {
        id: "rep-mat-1",
        authorId: "usr-seed-2",
        authorName: "Nadia Putri",
        authorRole: "student",
        content:
          "Coba buka Lab 3D Dimensi Tiga dulu lalu putar sudut pandangnya. Cari segitiga yang tegak lurus bidang alas, biasanya langsung kelihatan garis tingginya.",
        createdAt: "2026-12-27T09:24:00.000Z",
      },
    ],
  },
  {
    id: "post-fis-1",
    channelId: "fisika",
    authorId: "usr-seed-3",
    authorName: "Dimas Pratama",
    authorRole: "student",
    content:
      "Di soal gerak parabola, kalau sudut elevasinya 45° apakah jangkauan maksimum selalu paling jauh meski v₀ kecil?",
    createdAt: "2026-12-27T10:05:00.000Z",
    replies: [
      {
        id: "rep-fis-1",
        authorId: "usr-admin-pilar",
        authorName: "Admin Pilar",
        authorRole: "admin",
        content:
          "Benar untuk v₀ yang sama dan tanpa hambatan udara, karena Xₘₐₖₛ = (v₀² · sin 2θ)/g mencapai maksimum saat sin 2θ = 1 (θ = 45°).",
        createdAt: "2026-12-27T10:18:00.000Z",
      },
    ],
  },
  {
    id: "post-kim-1",
    channelId: "kimia",
    authorId: "usr-seed-4",
    authorName: "Aulia Rahma",
    authorRole: "student",
    content:
      "Ada tips mudah menghafal sudut ikatan VSEPR untuk molekul yang punya pasangan elektron bebas seperti NH₃ dan H₂O?",
    createdAt: "2026-12-27T11:20:00.000Z",
    replies: [
      {
        id: "rep-kim-1",
        authorId: "usr-seed-1",
        authorName: "Raka Mahendra",
        authorRole: "student",
        content:
          "Patokannya CH₄ tetrahedral 109,5°. Setiap 1 pasangan elektron bebas masuk, sudutnya turun sekitar 2–2,5°: NH₃ jadi ~107° dan H₂O jadi ~104,5°.",
        createdAt: "2026-12-27T11:35:00.000Z",
      },
    ],
  },
  {
    id: "post-tka-1",
    channelId: "persiapan-tka",
    authorId: "usr-seed-2",
    authorName: "Nadia Putri",
    authorRole: "student",
    content:
      "Bagi jadwal belajar TKA dong! Lebih efektif belajar 1 mapel fokus per hari atau campur Matematika + Fisika + Kimia setiap hari?",
    createdAt: "2026-12-27T12:10:00.000Z",
    replies: [
      {
        id: "rep-tka-1",
        authorId: "usr-seed-3",
        authorName: "Dimas Pratama",
        authorRole: "student",
        content:
          "Aku biasanya 1 mapel utama 40 menit + review rumus 15 menit dari mapel lain biar tetap ingat pola soalnya.",
        createdAt: "2026-12-27T12:28:00.000Z",
      },
    ],
  },
];
