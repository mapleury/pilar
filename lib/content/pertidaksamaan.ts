import type { Question, Topic } from "../data";

/** Algebra topic 8. TKA Matematika, element Aljabar: pertidaksamaan linear. */
export const PERTIDAKSAMAAN_TOPIC = 8;

const topic: Topic = {
  title: "Pertidaksamaan Linear",
  summary: "Menyelesaikan ax + b < c dan menggambar penyelesaiannya pada garis bilangan.",
  explain: [
    "Pertidaksamaan linear diselesaikan seperti persamaan: pindahkan suku dan bagi dengan koefisien x. Bedanya, jawabannya berupa himpunan bilangan, bukan satu nilai.",
    "Jika kedua ruas dikali atau dibagi bilangan negatif, tanda pertidaksamaan harus dibalik. Lingkaran penuh pada garis bilangan berarti batas ikut (≤ atau ≥), lingkaran kosong berarti batas tidak ikut (< atau >).",
  ],
  formulas: ["ax + b < c  ⇒  x < (c − b)/a,  jika a > 0", "Jika a < 0, tanda dibalik: x > (c − b)/a", "≤ dan ≥: batas ikut (lingkaran penuh)", "< dan >: batas tidak ikut (lingkaran kosong)"],
  instructions: "Pilih tanda, koefisien a, serta nilai b dan c. Perhatikan arah sinar penyelesaian, dan lihat tandanya terbalik saat a negatif.",
  example: { problem: "Selesaikan 2x + 3 < 11.", steps: ["Kurangi 3 di kedua ruas: 2x < 8.", "Bagi 2 (positif, tanda tetap): x < 4.", "Penyelesaiannya semua bilangan real kurang dari 4."] },
};

const questions: Question[] = [
  { topic: PERTIDAKSAMAAN_TOPIC, level: "Easy", prompt: "Penyelesaian 3x − 6 > 9 adalah …", options: ["x > 1", "x > 5", "x < 5", "x > 15"], answer: 1,
    hint: "Tambahkan 6 ke kedua ruas, lalu bagi 3.",
    why: ["x > 1 muncul jika 6 dikurangi, bukan ditambahkan, ke 9.", "Benar: 3x > 15, sehingga x > 5.", "x < 5 membalik tanda padahal membagi dengan 3 (positif).", "x > 15 lupa membagi dengan 3."] },
  { topic: PERTIDAKSAMAAN_TOPIC, level: "Easy", prompt: "Pada x ≥ 2, titik batas 2 pada garis bilangan digambar …", options: ["lingkaran kosong", "lingkaran penuh", "tidak digambar", "tanda panah ke kiri"], answer: 1,
    hint: "Apakah 2 ikut menjadi penyelesaian pada tanda ≥?",
    why: ["Lingkaran kosong dipakai untuk < atau >, ketika batas tidak ikut.", "Benar: tanda ≥ berarti 2 ikut, sehingga lingkarannya penuh.", "Titik batas selalu digambar.", "Sinar x ≥ 2 mengarah ke kanan, bukan ke kiri."] },
  { topic: PERTIDAKSAMAAN_TOPIC, level: "Medium", prompt: "Penyelesaian −2x + 4 ≤ 10 adalah …", options: ["x ≤ −3", "x ≥ −3", "x ≤ 3", "x ≥ 3"], answer: 1,
    hint: "Setelah 4 dipindahkan, kamu membagi dengan −2. Apa yang terjadi pada tanda?",
    why: ["x ≤ −3 tidak membalik tanda saat dibagi −2.", "Benar: −2x ≤ 6, dibagi −2 tanda dibalik sehingga x ≥ −3.", "x ≤ 3 salah tanda dan salah angka (6 ÷ −2 = −3).", "x ≥ 3 arahnya benar tetapi angkanya salah: 6 ÷ (−2) = −3."] },
  { topic: PERTIDAKSAMAAN_TOPIC, level: "Medium", prompt: "Bilangan bulat terbesar yang memenuhi 2x + 1 < 9 adalah …", options: ["3", "4", "5", "8"], answer: 0,
    hint: "Selesaikan dulu pertidaksamaannya. Apakah batasnya ikut?",
    why: ["Benar: x < 4, sehingga bilangan bulat terbesar adalah 3.", "4 tidak memenuhi karena 2·4 + 1 = 9, bukan kurang dari 9.", "5 membuat 2x + 1 = 11, lebih dari 9.", "8 adalah nilai di ruas kanan, bukan x."] },
  { topic: PERTIDAKSAMAAN_TOPIC, level: "Hard", prompt: "Himpunan penyelesaian 5 − 3x < 11 adalah …", options: ["x < −2", "x > −2", "x < 2", "x > 2"], answer: 1,
    hint: "Kurangi 5 dari kedua ruas, lalu bagi dengan −3.",
    why: ["x < −2 tidak membalik tanda saat dibagi −3.", "Benar: −3x < 6, dibagi −3 membalik tanda sehingga x > −2.", "x < 2 salah tanda dan salah angka.", "x > 2 mengabaikan tanda negatif pada hasil 6 ÷ (−3)."] },
];

export const pertidaksamaan = { topic, questions };