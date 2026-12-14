import type { Question, Topic } from "../data";

/** Algebra topics 6 and 7. TKA Matematika, element Bilangan: bilangan real, bilangan asli, pecahan. */
export const BILANGAN_TOPIC = 6;
export const PECAHAN_TOPIC = 7;

const topics: Topic[] = [
  {
    title: "Bilangan Real",
    summary: "Bilangan asli, cacah, bulat, rasional, irasional, dan letaknya pada garis bilangan.",
    explain: [
      "Bilangan asli adalah 1, 2, 3, …. Jika ditambah 0 disebut bilangan cacah, dan jika ditambah lawan-lawannya yang negatif disebut bilangan bulat.",
      "Bilangan rasional dapat ditulis sebagai pecahan a/b dengan b ≠ 0, sedangkan bilangan irasional seperti √2 dan π tidak bisa. Keduanya bersama-sama membentuk bilangan real, yaitu semua titik pada garis bilangan.",
    ],
    formulas: ["Asli ⊂ Cacah ⊂ Bulat ⊂ Rasional ⊂ Real", "Rasional: a/b, b ≠ 0", "Irasional: desimalnya tak berulang dan tak berakhir", "Urutan: a < b jika a berada di kiri b"],
    instructions: "Pilih sebuah bilangan atau geser titiknya pada garis bilangan, lalu lihat himpunan bilangan mana saja yang memuatnya.",
    example: {
      problem: "Kelompokkan −3, 0, 0,5, dan √2 ke dalam himpunan bilangan yang sesuai.",
      steps: ["−3 adalah bilangan bulat, sehingga juga rasional dan real.", "0 adalah bilangan cacah (bukan asli), juga bulat dan rasional.", "0,5 = 1/2 adalah bilangan rasional, bukan bulat.", "√2 tidak bisa ditulis sebagai pecahan, jadi irasional, tetapi tetap real."],
    },
  },
  {
    title: "Pecahan",
    summary: "Menyederhanakan, membandingkan, serta menjumlahkan pecahan.",
    explain: [
      "Pecahan a/b menyatakan a bagian dari b bagian yang sama besar. Pecahan disederhanakan dengan membagi pembilang dan penyebut dengan FPB-nya.",
      "Untuk menjumlahkan atau mengurangkan, samakan dulu penyebutnya. Perkalian dilakukan langsung (pembilang × pembilang, penyebut × penyebut), sedangkan pembagian berarti mengalikan dengan kebalikan.",
    ],
    formulas: ["a/b + c/d = (ad + bc) / bd", "a/b × c/d = ac / bd", "a/b ÷ c/d = a/b × d/c", "Sederhana: bagi pembilang dan penyebut dengan FPB"],
    instructions: "Atur pembilang dan penyebut kedua pecahan. Perhatikan batang biru dan oranye, lalu lihat jumlahnya pada batang paling bawah.",
    example: { problem: "Hitung 1/2 + 1/3.", steps: ["Samakan penyebut: KPK dari 2 dan 3 adalah 6.", "1/2 = 3/6 dan 1/3 = 2/6.", "3/6 + 2/6 = 5/6."] },
  },
];

const questions: Question[] = [
  { topic: BILANGAN_TOPIC, level: "Easy", prompt: "Manakah yang merupakan bilangan irasional?", options: ["0,25", "√9", "√5", "22/7"], answer: 2,
    hint: "Bilangan irasional tidak bisa ditulis sebagai pecahan a/b.",
    why: ["0,25 = 1/4 adalah rasional.", "√9 = 3 adalah bilangan bulat, jadi rasional.", "Benar: √5 ≈ 2,236… desimalnya tidak berulang dan tidak berakhir.", "22/7 berbentuk pecahan, jadi rasional (hanya pendekatan untuk π)."] },
  { topic: BILANGAN_TOPIC, level: "Easy", prompt: "Bilangan terkecil yang termasuk bilangan cacah adalah …", options: ["−1", "0", "1", "tidak ada"], answer: 1,
    hint: "Bilangan cacah adalah bilangan asli ditambah satu bilangan lagi.",
    why: ["−1 adalah bilangan bulat negatif, bukan cacah.", "Benar: bilangan cacah dimulai dari 0.", "1 adalah bilangan asli terkecil, bukan cacah terkecil.", "Ada, yaitu 0."] },
  { topic: BILANGAN_TOPIC, level: "Medium", prompt: "Manakah urutan yang benar dari yang terkecil ke terbesar?", options: ["−2, −1/2, 0, √2", "−1/2, −2, 0, √2", "0, −1/2, −2, √2", "−2, 0, −1/2, √2"], answer: 0,
    hint: "Ubah semuanya ke desimal. Pada garis bilangan, bilangan di kiri selalu lebih kecil.",
    why: ["Benar: −2 < −0,5 < 0 < 1,41….", "−1/2 lebih besar dari −2, jadi tidak boleh berada di depannya.", "0 lebih besar dari −1/2 dan −2, jadi tidak boleh paling awal.", "0 lebih besar dari −1/2, sehingga posisinya salah."] },
  { topic: BILANGAN_TOPIC, level: "Medium", prompt: "Pernyataan yang benar adalah …", options: ["Setiap bilangan bulat adalah bilangan rasional", "Setiap bilangan rasional adalah bilangan bulat", "Bilangan irasional adalah bilangan rasional", "0 adalah bilangan asli"], answer: 0,
    hint: "Bilangan bulat n dapat ditulis sebagai pecahan apa?",
    why: ["Benar: bilangan bulat n dapat ditulis n/1.", "Pecahan seperti 1/2 rasional tetapi bukan bulat.", "Irasional justru tidak dapat ditulis sebagai pecahan.", "Bilangan asli dimulai dari 1; 0 adalah bilangan cacah."] },
  { topic: BILANGAN_TOPIC, level: "Hard", prompt: "Bilangan real yang terletak di antara 1/3 dan 1/2 adalah …", options: ["2/5", "3/5", "1/4", "1/6"], answer: 0,
    hint: "Ubah semua pecahan ke desimal: 1/3 ≈ 0,33 dan 1/2 = 0,5.",
    why: ["Benar: 2/5 = 0,4, lebih dari 0,33 dan kurang dari 0,5.", "3/5 = 0,6, lebih besar dari 1/2.", "1/4 = 0,25, lebih kecil dari 1/3.", "1/6 ≈ 0,17, lebih kecil dari 1/3."] },

  { topic: PECAHAN_TOPIC, level: "Easy", prompt: "Bentuk paling sederhana dari 12/18 adalah …", options: ["1/2", "2/3", "3/4", "6/9"], answer: 1,
    hint: "Bagi pembilang dan penyebut dengan FPB-nya.",
    why: ["12/18 dibagi 6 menghasilkan 2/3, bukan 1/2.", "Benar: FPB 12 dan 18 adalah 6, sehingga 12/18 = 2/3.", "3/4 bernilai 0,75, sedangkan 12/18 ≈ 0,67.", "6/9 bernilai sama tetapi belum paling sederhana (masih bisa dibagi 3)."] },
  { topic: PECAHAN_TOPIC, level: "Easy", prompt: "Hasil 1/4 + 2/4 adalah …", options: ["3/8", "3/4", "2/4", "1/2"], answer: 1,
    hint: "Penyebutnya sudah sama. Apa yang dijumlahkan?",
    why: ["3/8 ikut menjumlahkan penyebut, padahal penyebut tetap.", "Benar: penyebut sama, jadi jumlahkan pembilang: (1 + 2)/4 = 3/4.", "2/4 hanya pecahan kedua, belum dijumlahkan.", "1/2 = 2/4, bukan hasil penjumlahan."] },
  { topic: PECAHAN_TOPIC, level: "Medium", prompt: "Hasil 2/3 + 3/4 adalah …", options: ["5/7", "17/12", "1/12", "6/12"], answer: 1,
    hint: "Samakan penyebut dengan KPK 3 dan 4, yaitu 12.",
    why: ["5/7 menjumlahkan pembilang dan penyebut secara terpisah.", "Benar: 8/12 + 9/12 = 17/12.", "1/12 adalah selisih 3/4 − 2/3, bukan jumlahnya.", "6/12 adalah hasil perkalian 2/3 × 3/4, bukan penjumlahan."] },
  { topic: PECAHAN_TOPIC, level: "Medium", prompt: "Hasil 3/5 ÷ 3/10 adalah …", options: ["9/50", "2", "1/2", "9/10"], answer: 1,
    hint: "Pembagian pecahan sama dengan perkalian dengan kebalikan.",
    why: ["9/50 adalah hasil perkalian 3/5 × 3/10.", "Benar: 3/5 × 10/3 = 30/15 = 2.", "1/2 diperoleh jika urutannya terbalik (3/10 ÷ 3/5).", "9/10 tidak berasal dari operasi pembagian ini."] },
  { topic: PECAHAN_TOPIC, level: "Hard", prompt: "Urutan dari yang terbesar ke terkecil untuk 3/4, 5/8, dan 7/10 adalah …", options: ["3/4, 7/10, 5/8", "3/4, 5/8, 7/10", "7/10, 3/4, 5/8", "5/8, 7/10, 3/4"], answer: 0,
    hint: "Ubah ke desimal: 0,75; 0,625; dan 0,7.",
    why: ["Benar: 0,75 > 0,7 > 0,625.", "5/8 = 0,625 lebih kecil dari 7/10 = 0,7, jadi tidak boleh di tengah.", "3/4 = 0,75 adalah yang terbesar, bukan 7/10.", "Urutan ini dari kecil ke besar, bukan dari besar ke kecil."] },
];

export const bilangan = { topics, questions };