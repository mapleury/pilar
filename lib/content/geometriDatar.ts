import type { Question, Topic } from "../data";

/** Geometry topics 3 and 4. TKA Matematika, element Geometri dan Pengukuran: bangun datar dan jarak. */
export const SEGITIGA_SEGIEMPAT_TOPIC = 3;
export const JARAK_TOPIC = 4;

const topics: Topic[] = [
  {
    title: "Segitiga & Segiempat",
    summary: "Luas dan keliling segitiga, persegi panjang, jajar genjang, dan trapesium.",
    explain: [
      "Luas segitiga adalah setengah alas kali tinggi. Persegi panjang dan jajar genjang sama-sama berluas alas kali tinggi, karena jajar genjang dapat digeser menjadi persegi panjang.",
      "Trapesium memiliki sepasang sisi sejajar, dan luasnya memakai rata-rata sisi sejajar kali tinggi. Keliling adalah jumlah semua sisi, sehingga sisi miring harus dihitung dengan teorema Pythagoras.",
    ],
    formulas: ["Segitiga: L = ½ · a · t", "Persegi panjang: L = p · l,  K = 2(p + l)", "Jajar genjang: L = a · t", "Trapesium: L = ½ (a + b) · t", "Pythagoras: c² = a² + b²"],
    instructions: "Pilih bangun, lalu geser alas dan tinggi. Perhatikan jajar genjang yang miring tetap berluas sama selama alas dan tingginya tetap.",
    example: { problem: "Trapesium memiliki sisi sejajar 8 dan 4, serta tinggi 5. Tentukan luasnya.", steps: ["L = ½ · (8 + 4) · 5.", "L = ½ · 12 · 5 = 30 satuan luas."] },
  },
  {
    title: "Jarak antar Objek",
    summary: "Jarak titik ke titik, titik ke garis, dan titik ke bidang.",
    explain: [
      "Jarak antara dua objek adalah panjang ruas garis terpendek yang menghubungkan keduanya. Ruas terpendek itu selalu tegak lurus terhadap garis atau bidangnya.",
      "Jarak dua titik dihitung dengan rumus Pythagoras tiga dimensi. Untuk titik ke garis atau ke bidang, cari dulu titik kaki tegak lurusnya, lalu hitung jarak ke titik tersebut.",
    ],
    formulas: ["Titik ke titik: d = √(x² + y² + z²)", "Titik ke sumbu x: d = √(y² + z²)", "Titik ke bidang alas (y = 0): d = |y|", "Dua titik: d = √((x₂ − x₁)² + (y₂ − y₁)² + (z₂ − z₁)²)"],
    instructions: "Pilih jenis jarak, lalu geser x, y, dan z. Garis putus-putus adalah jarak terpendek, dan titik oranye adalah kaki tegak lurusnya.",
    example: { problem: "Hitung jarak titik P(3, 4, 12) ke titik asal.", steps: ["d = √(3² + 4² + 12²).", "d = √(9 + 16 + 144) = √169 = 13."] },
  },
];

const questions: Question[] = [
  { topic: SEGITIGA_SEGIEMPAT_TOPIC, level: "Easy", prompt: "Segitiga beralas 10 cm dan tinggi 6 cm. Berapa luasnya?", options: ["16 cm²", "30 cm²", "60 cm²", "32 cm²"], answer: 1,
    hint: "Luas segitiga adalah setengah alas kali tinggi.",
    why: ["16 menjumlahkan alas dan tinggi.", "Benar: ½ · 10 · 6 = 30 cm².", "60 lupa mengalikan dengan ½ (itu luas persegi panjang).", "32 adalah keliling persegi panjang 10 × 6, bukan luas segitiga."] },
  { topic: SEGITIGA_SEGIEMPAT_TOPIC, level: "Easy", prompt: "Persegi panjang berukuran 9 cm × 4 cm. Berapa kelilingnya?", options: ["13 cm", "26 cm", "36 cm", "18 cm"], answer: 1,
    hint: "Keliling adalah jumlah semua sisi, yaitu dua panjang dan dua lebar.",
    why: ["13 hanya menjumlahkan panjang dan lebar sekali.", "Benar: 2 · (9 + 4) = 26 cm.", "36 adalah luasnya, bukan keliling.", "18 adalah 2 × 9, hanya dua sisi panjang."] },
  { topic: SEGITIGA_SEGIEMPAT_TOPIC, level: "Medium", prompt: "Jajar genjang beralas 12 cm dan tinggi 5 cm (sisi miringnya 6,5 cm). Berapa luasnya?", options: ["30 cm²", "60 cm²", "78 cm²", "17 cm²"], answer: 1,
    hint: "Luas jajar genjang memakai tinggi tegak lurus, bukan sisi miring.",
    why: ["30 cm² adalah luas segitiga, memakai ½.", "Benar: L = alas × tinggi = 12 · 5 = 60 cm².", "78 adalah 12 × 6,5; sisi miring bukan tinggi.", "17 adalah 12 + 5, menjumlahkan bukan mengalikan."] },
  { topic: SEGITIGA_SEGIEMPAT_TOPIC, level: "Medium", prompt: "Trapesium memiliki sisi sejajar 6 dan 10, serta tinggi 4. Berapa luasnya?", options: ["32", "40", "64", "24"], answer: 0,
    hint: "L = ½ · (jumlah sisi sejajar) · tinggi.",
    why: ["Benar: ½ · (6 + 10) · 4 = 32.", "40 adalah 10 × 4, hanya memakai sisi terpanjang.", "64 lupa mengalikan dengan ½.", "24 adalah 6 × 4, hanya memakai sisi terpendek."] },
  { topic: SEGITIGA_SEGIEMPAT_TOPIC, level: "Hard", prompt: "Segitiga siku-siku memiliki sisi tegak 6 dan 8. Berapa kelilingnya?", options: ["14", "24", "28", "48"], answer: 1,
    hint: "Cari sisi miring dengan Pythagoras, lalu jumlahkan ketiga sisi.",
    why: ["14 hanya menjumlahkan dua sisi tegak.", "Benar: sisi miring √(36 + 64) = 10, keliling = 6 + 8 + 10 = 24.", "28 menggandakan jumlah sisi tegak (14 + 14).", "48 adalah 6 × 8, hasil kali dua sisi tegak."] },

  { topic: JARAK_TOPIC, level: "Easy", prompt: "Jarak titik (3, 4, 0) ke titik asal adalah …", options: ["5", "7", "12", "25"], answer: 0,
    hint: "Gunakan d = √(x² + y² + z²).",
    why: ["Benar: √(9 + 16) = 5.", "7 adalah 3 + 4, menjumlahkan tanpa mengakarkan.", "12 adalah 3 × 4.", "25 adalah jumlah kuadrat sebelum diakarkan."] },
  { topic: JARAK_TOPIC, level: "Easy", prompt: "Jarak terpendek dari sebuah titik ke garis selalu …", options: ["miring terhadap garis", "sejajar dengan garis", "tegak lurus terhadap garis", "sama dengan panjang garis"], answer: 2,
    hint: "Bayangkan menjatuhkan titik langsung ke garis.",
    why: ["Ruas miring selalu lebih panjang daripada yang tegak lurus.", "Ruas sejajar tidak pernah menyentuh garis, sehingga tidak mengukur jarak.", "Benar: ruas yang tegak lurus adalah yang terpendek.", "Panjang garis tidak terkait dengan jarak titik ke garis."] },
  { topic: JARAK_TOPIC, level: "Medium", prompt: "Sebuah kubus berusuk 6 cm. Berapa jarak dua titik sudut yang berseberangan (diagonal ruang)?", options: ["6√2", "6√3", "12", "18"], answer: 1,
    hint: "Diagonal ruang kubus adalah √(a² + a² + a²).",
    why: ["6√2 adalah diagonal sisi, bukan diagonal ruang.", "Benar: √(6² + 6² + 6²) = 6√3.", "12 adalah 6 + 6.", "18 adalah 6 + 6 + 6."] },
  { topic: JARAK_TOPIC, level: "Medium", prompt: "Jarak titik (2, 5, 12) ke sumbu x adalah …", options: ["13", "5", "12", "√173"], answer: 0,
    hint: "Jarak ke sumbu x hanya memakai koordinat y dan z.",
    why: ["Benar: √(5² + 12²) = 13.", "5 hanya komponen y.", "12 hanya komponen z.", "√173 ikut menyertakan x² = 4, padahal jarak ke sumbu x tidak memakai koordinat x."] },
  { topic: JARAK_TOPIC, level: "Hard", prompt: "Titik P(1, −7, 4) berjarak berapa dari bidang alas (y = 0)?", options: ["1", "4", "7", "−7"], answer: 2,
    hint: "Jarak ke bidang y = 0 adalah nilai mutlak koordinat y.",
    why: ["1 adalah koordinat x.", "4 adalah koordinat z.", "Benar: jarak ke bidang y = 0 adalah |y| = |−7| = 7.", "Jarak tidak pernah negatif, jadi gunakan nilai mutlak."] },
];

export const geometriDatar = { topics, questions };