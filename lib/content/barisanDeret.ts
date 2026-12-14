import type { Question, Topic } from "../data";

/** Algebra topic 5. TKA Matematika, element Aljabar: barisan dan deret. */
export const BARISAN_DERET_TOPIC = 5;

const topic: Topic = {
  title: "Barisan & Deret",
  summary: "Suku ke-n dan jumlah n suku pada barisan aritmetika dan geometri.",
  explain: [
    "Barisan adalah daftar bilangan yang berurutan menurut aturan tertentu, sedangkan deret adalah hasil penjumlahan suku-sukunya. Pada barisan aritmetika, setiap suku bertambah dengan beda yang tetap.",
    "Pada barisan geometri, setiap suku dikalikan dengan rasio yang tetap, sehingga nilainya bisa tumbuh sangat cepat jika rasio lebih dari 1.",
  ],
  formulas: ["Aritmetika: Uₙ = a + (n − 1)b", "Aritmetika: Sₙ = n/2 · (2a + (n − 1)b)", "Geometri: Uₙ = a · rⁿ⁻¹", "Geometri: Sₙ = a(rⁿ − 1) / (r − 1),  r ≠ 1"],
  instructions: "Pilih jenis barisan, lalu geser a, beda atau rasio, dan n. Bandingkan batang aritmetika yang naik rata dengan batang geometri yang melonjak.",
  example: {
    problem: "Barisan aritmetika memiliki suku pertama 5 dan beda 3. Tentukan suku ke-10 dan jumlah 10 suku pertamanya.",
    steps: ["U₁₀ = 5 + (10 − 1) · 3 = 32.", "S₁₀ = 10/2 · (5 + 32) = 5 · 37 = 185."],
  },
};

const questions: Question[] = [
  {
    topic: BARISAN_DERET_TOPIC, level: "Easy", prompt: "Pada barisan 4, 7, 10, 13, …, berapakah suku ke-8?", options: ["22", "25", "28", "31"], answer: 1,
    hint: "Beda barisan ini 3. Suku ke-8 adalah suku pertama ditambah 7 kali beda.",
    why: ["22 adalah suku ke-7 (4 + 6 · 3).", "Benar: U₈ = 4 + 7 · 3 = 25.", "28 berasal dari 4 + 8 · 3, mengalikan n padahal seharusnya (n − 1).", "31 adalah suku ke-10 (4 + 9 · 3)."],
  },
  {
    topic: BARISAN_DERET_TOPIC, level: "Easy", prompt: "Barisan geometri 2, 6, 18, … memiliki rasio berapa?", options: ["2", "3", "4", "9"], answer: 1,
    hint: "Rasio adalah hasil bagi suku dengan suku sebelumnya.",
    why: ["2 adalah suku pertama, bukan rasio.", "Benar: 6 ÷ 2 = 3 dan 18 ÷ 6 = 3.", "4 adalah selisih 6 − 2, yaitu pola aritmetika.", "9 adalah 18 ÷ 2, membagi dua suku yang tidak berurutan."],
  },
  {
    topic: BARISAN_DERET_TOPIC, level: "Medium", prompt: "Berapakah jumlah 10 suku pertama dari deret 3 + 5 + 7 + 9 + …?", options: ["21", "110", "120", "240"], answer: 2,
    hint: "Gunakan Sₙ = n/2 · (2a + (n − 1)b) dengan a = 3 dan b = 2.",
    why: ["21 adalah suku ke-10, bukan jumlahnya.", "110 muncul jika memakai (n − 2) alih-alih (n − 1) pada rumus.", "Benar: S₁₀ = 10/2 · (2 · 3 + 9 · 2) = 5 · 24 = 120.", "240 lupa membagi dua, yaitu n · (2a + (n − 1)b)."],
  },
  {
    topic: BARISAN_DERET_TOPIC, level: "Medium", prompt: "Berapakah suku ke-6 dari barisan geometri 3, 6, 12, …?", options: ["18", "48", "96", "192"], answer: 2,
    hint: "Gunakan Uₙ = a · rⁿ⁻¹ dengan a = 3 dan r = 2.",
    why: ["18 adalah 3 × 6, mengalikan dengan n, bukan memakai rasio berpangkat.", "48 adalah suku ke-5 (3 · 2⁴).", "Benar: U₆ = 3 · 2⁵ = 96.", "192 adalah suku ke-7 (3 · 2⁶)."],
  },
  {
    topic: BARISAN_DERET_TOPIC, level: "Medium", prompt: "Berapakah jumlah 4 suku pertama barisan geometri 1, 2, 4, 8, …?", options: ["8", "15", "16", "31"], answer: 1,
    hint: "Gunakan Sₙ = a(rⁿ − 1) / (r − 1) dengan a = 1, r = 2, n = 4.",
    why: ["8 hanya suku ke-4, belum dijumlahkan.", "Benar: S₄ = 1 · (2⁴ − 1) / (2 − 1) = 15.", "16 adalah suku ke-5, bukan jumlah 4 suku.", "31 adalah jumlah 5 suku pertama."],
  },
  {
    topic: BARISAN_DERET_TOPIC, level: "Hard", prompt: "Suku ke-3 dan suku ke-7 suatu barisan aritmetika berturut-turut 11 dan 27. Berapakah suku pertamanya?", options: ["1", "3", "5", "7"], answer: 1,
    hint: "Selisih U₇ dan U₃ sama dengan 4 kali beda. Cari beda dulu, lalu mundur ke suku pertama.",
    why: ["a = 1 membuat U₃ = 1 + 2 · 4 = 9, bukan 11.", "Benar: 4b = 27 − 11 = 16, sehingga b = 4 dan a = 11 − 2 · 4 = 3.", "a = 5 membuat U₃ = 13, bukan 11.", "a = 7 membuat U₃ = 15, bukan 11."],
  },
];

export const barisanDeret = { topic, questions };