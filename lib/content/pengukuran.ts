import type { Question, Topic } from "../data";

/** Fisika, Kinematika: Pengukuran (jangka sorong, mikrometer sekrup, neraca tiga lengan, angka penting). Indeks topik Fisika: 3. */
export const PENGUKURAN = 3;

const topics: Topic[] = [
  {
    title: "Pengukuran dan Angka Penting",
    summary: "Membaca jangka sorong dan mikrometer sekrup, serta melaporkan hasil dengan angka penting.",
    explain: [
      "Mengukur berarti membandingkan suatu besaran dengan alat ukur yang sesuai. Jangka sorong memiliki skala utama (dalam mm) dan skala nonius. Pada jangka sorong berketelitian 0.1 mm, 10 skala nonius sama panjang dengan 9 mm skala utama. Hasil = skala utama (di kiri angka nol nonius) + garis nonius yang berimpit × 0.1 mm.",
      "Mikrometer sekrup berketelitian 0.01 mm. Skala utama pada selubung memiliki ruas 0.5 mm, dan skala putar memiliki 50 bagian. Hasil = skala utama + skala putar × 0.01 mm. Neraca tiga lengan mengukur massa dengan menjumlahkan posisi beban pada ketiga lengannya.",
      "Aturan angka penting: semua angka bukan nol adalah angka penting, nol di antara angka bukan nol juga penting, nol di akhir setelah koma juga penting, sedangkan nol di depan hanya penentu posisi koma. Pada perkalian dan pembagian, hasil memiliki angka penting sebanyak data yang paling sedikit. Pada penjumlahan dan pengurangan, hasil mengikuti jumlah desimal yang paling sedikit.",
    ],
    formulas: ["Jangka sorong: hasil = SU + (SN × 0.1 mm)", "Mikrometer sekrup: hasil = SU + (SP × 0.01 mm)", "Ketelitian = skala terkecil,  ketidakpastian ≈ ½ × skala terkecil", "Perkalian dan pembagian: angka penting hasil = yang paling sedikit", "Penjumlahan dan pengurangan: desimal hasil = yang paling sedikit"],
    instructions: "Geser bukaan rahang jangka sorong. Baca skala utama tepat di kiri angka nol nonius, lalu cari garis nonius yang berimpit dengan garis skala utama (disorot oranye). Bandingkan dengan hasil di panel.",
    example: {
      problem: "Skala utama jangka sorong menunjukkan 23 mm lebih, dan garis nonius ke-6 berimpit dengan garis skala utama. Berapa hasil pengukurannya (ketelitian 0.1 mm)?",
      steps: ["Skala utama (SU) = 23 mm.", "Skala nonius (SN) = 6 × 0.1 mm = 0.6 mm.", "Hasil = 23 + 0.6 = 23.6 mm = 2.36 cm."],
    },
  },
];

const questions: Question[] = [
  { topic: PENGUKURAN, level: "Easy", prompt: "Jangka sorong dengan 10 skala nonius sama panjang dengan 9 mm skala utama memiliki ketelitian …", options: ["0.01 mm", "0.1 mm", "0.5 mm", "1 mm"], answer: 1,
    hint: "Bandingkan selisih 1 mm skala utama dengan 0.9 mm skala nonius.",
    why: ["0.01 mm adalah ketelitian mikrometer sekrup.", "Benar: selisih satu skala utama (1 mm) dan satu skala nonius (0.9 mm) adalah 0.1 mm.", "0.5 mm adalah panjang satu ruas skala utama pada mikrometer sekrup.", "1 mm adalah skala terkecil skala utama, bukan ketelitian nonius."] },
  { topic: PENGUKURAN, level: "Medium", prompt: "Pada jangka sorong, skala utama menunjukkan 4.2 cm lebih dan garis nonius ke-7 berimpit. Hasil pengukuran adalah …", options: ["4.27 cm", "4.207 cm", "4.72 cm", "4.9 cm"], answer: 0,
    hint: "Ubah dulu 4.2 cm menjadi mm, lalu tambahkan 7 × 0.1 mm.",
    why: ["Benar: 42 mm + 7 × 0.1 mm = 42.7 mm = 4.27 cm.", "4.207 cm memakai ketelitian 0.01 mm, padahal jangka sorong ini 0.1 mm.", "4.72 cm menukar angka skala utama dan nonius.", "4.9 cm menjumlahkan 4.2 cm dengan 0.7 cm, lupa bahwa nonius bernilai 0.1 mm per bagian."] },
  { topic: PENGUKURAN, level: "Medium", prompt: "Mikrometer sekrup menunjukkan skala utama 5.5 mm dan skala putar 28. Hasil pengukuran adalah …", options: ["5.78 mm", "5.528 mm", "8.30 mm", "33.5 mm"], answer: 0,
    hint: "Setiap bagian skala putar bernilai 0.01 mm.",
    why: ["Benar: 5.5 + 28 × 0.01 = 5.78 mm.", "5.528 mm memakai 0.001 mm per bagian, padahal ketelitian mikrometer 0.01 mm.", "8.30 mm memakai 0.1 mm per bagian skala putar.", "33.5 mm menjumlahkan 28 sebagai milimeter utuh."] },
  { topic: PENGUKURAN, level: "Medium", prompt: "Hasil pengukuran panjang 0.0420 m memiliki berapa angka penting?", options: ["2", "3", "4", "5"], answer: 1,
    hint: "Nol di depan tidak dihitung, tetapi nol di akhir setelah koma dihitung.",
    why: ["2 mengabaikan nol di belakang yang berada setelah koma, padahal nol itu penting.", "Benar: angka 4, 2, dan 0 di belakang adalah angka penting, sedangkan dua nol di depan hanya penentu koma.", "4 menghitung salah satu nol di depan.", "5 menghitung semua digit, termasuk nol di depan."] },
  { topic: PENGUKURAN, level: "Hard", prompt: "Panjang 12.5 cm dan lebar 3.2 cm diukur. Luas persegi panjang sesuai aturan angka penting adalah …", options: ["4.0 × 10¹ cm²", "40.0 cm²", "40.00 cm²", "4 × 10¹ cm²"], answer: 0,
    hint: "12.5 × 3.2 = 40. Berapa angka penting data yang paling sedikit?",
    why: ["Benar: hasil perkalian mengikuti angka penting paling sedikit, yaitu 2 (dari 3.2), sehingga 4.0 × 10¹ cm².", "40.0 cm² memuat 3 angka penting, lebih banyak daripada data yang paling sedikit.", "40.00 cm² memuat 4 angka penting.", "4 × 10¹ cm² hanya memuat 1 angka penting, terlalu sedikit."] },
];

export const pengukuran = { topics, questions };