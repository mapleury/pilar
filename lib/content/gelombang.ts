import type { Question, Topic } from "../data";

/** Fisika, Gelombang: bunyi (gelombang mekanik, sumber bunyi, intensitas) dan cahaya (gelombang elektromagnetik, cermin, lensa, alat optik). Indeks topik Fisika: 9 dan 10. */
export const BUNYI = 9;
export const CAHAYA = 10;

const topics: Topic[] = [
  {
    title: "Bunyi",
    summary: "Gelombang bunyi, sumber bunyi (dawai dan pipa organa), intensitas, dan taraf intensitas.",
    explain: [
      "Bunyi adalah gelombang mekanik longitudinal, sehingga memerlukan medium dan tidak merambat di ruang hampa. Cepat rambat v = λ·f = λ/T. Di udara sekitar 340 m/s, dan lebih cepat di zat cair dan zat padat. Telinga manusia mendengar sekitar 20 Hz sampai 20 000 Hz; di bawahnya infrasonik, di atasnya ultrasonik.",
      "Sumber bunyi: dawai dan pipa organa. Dawai dan pipa organa terbuka memiliki fₙ = n·v/(2L) dengan n = 1, 2, 3, …. Pipa organa tertutup hanya memiliki harmonik ganjil: fₙ = (2n − 1)·v/(4L), sehingga perbandingan frekuensinya 1 : 3 : 5.",
      "Intensitas bunyi I = P/A = P/(4πr²) dalam W/m², berbanding terbalik dengan kuadrat jarak dari sumber. Taraf intensitas TI = 10 log (I/I₀) dB dengan I₀ = 10⁻¹² W/m². Bila ada n sumber identik, TI bertambah 10 log n dB.",
    ],
    formulas: ["v = λ · f = λ / T", "Dawai dan pipa organa terbuka: fₙ = n · v / (2L)", "Pipa organa tertutup: fₙ = (2n − 1) · v / (4L)", "I = P / (4π r²),  I₂ / I₁ = (r₁ / r₂)²", "TI = 10 log (I / I₀),  I₀ = 10⁻¹² W/m²", "n sumber identik: TI = TI₁ + 10 log n"],
    instructions: "Atur frekuensi dan panjang gelombang, lalu tekan Putar. Titik-titik adalah partikel udara yang bergetar searah rambatan (rapat dan renggang). Atur jarak pendengar untuk melihat intensitas dan taraf intensitas berubah.",
    example: {
      problem: "Sumber bunyi berdaya 4π × 10⁻⁴ W memancar merata ke segala arah. Tentukan intensitas dan taraf intensitas pada jarak 10 m.",
      steps: ["I = P / (4π r²) = 4π × 10⁻⁴ / (4π · 100) = 10⁻⁶ W/m².", "TI = 10 log (10⁻⁶ / 10⁻¹²) = 10 log 10⁶ = 60 dB."],
    },
  },
  {
    title: "Cahaya dan Alat Optik",
    summary: "Gelombang elektromagnetik, pemantulan, pembiasan, cermin, lensa, dan alat optik.",
    explain: [
      "Cahaya adalah gelombang elektromagnetik transversal yang dapat merambat di ruang hampa dengan c = 3 × 10⁸ m/s, dan memenuhi c = λ·f. Urutan spektrum dari frekuensi rendah ke tinggi: gelombang radio, mikro, inframerah, cahaya tampak, ultraviolet, sinar-X, sinar gamma.",
      "Pemantulan: sudut datang sama dengan sudut pantul. Pembiasan: cahaya membelok saat berpindah medium, n₁ sin θ₁ = n₂ sin θ₂. Dari medium lebih rapat ke kurang rapat, jika sudut datang melebihi sudut kritis (sin θc = n₂/n₁), terjadi pemantulan sempurna.",
      "Cermin dan lensa tipis memenuhi 1/f = 1/s + 1/s′. Cermin cekung dan lensa cembung bersifat mengumpulkan (f positif), sedangkan cermin cembung dan lensa cekung menyebarkan (f negatif). Perbesaran M = |s′/s|, f = R/2 pada cermin, dan daya lensa P = 1/f (f dalam meter, satuan dioptri). Mata miopi ditolong lensa cekung, hipermetropi lensa cembung, dan lup memberi perbesaran M = 25/f + 1 untuk mata berakomodasi maksimum.",
    ],
    formulas: ["c = λ · f  (c = 3 × 10⁸ m/s)", "Pemantulan: θ_datang = θ_pantul", "Snell: n₁ sin θ₁ = n₂ sin θ₂", "Sudut kritis: sin θc = n₂ / n₁  (n₁ > n₂)", "1/f = 1/s + 1/s′,  M = |s′| / s", "Cermin: f = R / 2.  Daya lensa: P = 1 / f (dioptri)", "Lup: M = 25 / f + 1 (akomodasi maksimum)"],
    instructions: "Pilih Pembiasan atau Lensa. Pada Pembiasan atur sudut datang dan indeks bias, dan lihat kapan terjadi pemantulan sempurna. Pada Lensa atur jarak benda dan fokus, dan lihat bayangan berpindah, berubah ukuran, atau menjadi maya.",
    example: {
      problem: "Benda berada 20 cm di depan lensa cembung dengan f = 10 cm. Tentukan jarak dan sifat bayangan.",
      steps: ["1/s′ = 1/f − 1/s = 1/10 − 1/20 = 1/20, sehingga s′ = 20 cm (positif).", "Perbesaran M = s′/s = 20/20 = 1.", "Bayangan nyata, terbalik, dan sama besar dengan benda."],
    },
  },
];

const questions: Question[] = [
  // ---- Bunyi ----
  { topic: BUNYI, level: "Easy", prompt: "Bunyi tidak dapat merambat di …", options: ["ruang hampa", "air", "kayu", "udara"], answer: 0,
    hint: "Bunyi adalah gelombang mekanik.",
    why: ["Benar: gelombang mekanik memerlukan medium, dan ruang hampa tidak memilikinya.", "Bunyi merambat di air, bahkan lebih cepat daripada di udara.", "Bunyi merambat di zat padat seperti kayu.", "Udara adalah medium yang umum bagi bunyi."] },
  { topic: BUNYI, level: "Medium", prompt: "Gelombang bunyi berfrekuensi 680 Hz merambat di udara dengan cepat rambat 340 m/s. Panjang gelombangnya adalah …", options: ["0.5 m", "2 m", "5 m", "231 200 m"], answer: 0,
    hint: "λ = v / f.",
    why: ["Benar: λ = 340 / 680 = 0.5 m.", "2 m membalik rumus menjadi f / v.", "5 m salah menggeser koma.", "231 200 m mengalikan v dengan f."] },
  { topic: BUNYI, level: "Medium", prompt: "Pipa organa terbuka sepanjang 0.85 m (v = 340 m/s). Frekuensi nada dasarnya adalah …", options: ["200 Hz", "400 Hz", "100 Hz", "170 Hz"], answer: 0,
    hint: "Pipa terbuka: f₁ = v / (2L).",
    why: ["Benar: f₁ = 340 / (2 · 0.85) = 200 Hz.", "400 Hz adalah v / L, atau harmonik kedua.", "100 Hz adalah nada dasar pipa tertutup dengan panjang yang sama.", "170 Hz adalah v / 2 tanpa membagi dengan panjang pipa."] },
  { topic: BUNYI, level: "Medium", prompt: "Perbandingan frekuensi tiga nada pertama pada pipa organa tertutup adalah …", options: ["1 : 3 : 5", "1 : 2 : 3", "1 : 2 : 4", "2 : 4 : 6"], answer: 0,
    hint: "Pipa tertutup: fₙ = (2n − 1) v / (4L).",
    why: ["Benar: pipa tertutup hanya memiliki harmonik ganjil, sehingga 1 : 3 : 5.", "1 : 2 : 3 berlaku untuk pipa organa terbuka dan dawai.", "1 : 2 : 4 tidak sesuai pola harmonik mana pun.", "2 : 4 : 6 sama dengan 1 : 2 : 3, pola pipa terbuka."] },
  { topic: BUNYI, level: "Medium", prompt: "Suatu bunyi memiliki intensitas 10⁻⁶ W/m². Taraf intensitasnya adalah … (I₀ = 10⁻¹² W/m²)", options: ["60 dB", "6 dB", "120 dB", "600 dB"], answer: 0,
    hint: "TI = 10 log (I / I₀).",
    why: ["Benar: TI = 10 log (10⁻⁶ / 10⁻¹²) = 10 log 10⁶ = 60 dB.", "6 dB lupa mengalikan eksponen dengan 10.", "120 dB menjumlahkan eksponen (6 + 6) lalu mengalikan 10.", "600 dB mengalikan eksponen dengan 100."] },
  { topic: BUNYI, level: "Hard", prompt: "Jarak pendengar dari sumber bunyi titik dijadikan 3 kali semula. Intensitas bunyi yang diterima menjadi …", options: ["1/9 kali semula", "1/3 kali semula", "3 kali semula", "9 kali semula"], answer: 0,
    hint: "I ∝ 1 / r².",
    why: ["Benar: I berbanding terbalik dengan r², sehingga menjadi 1/3² = 1/9.", "1/3 kali lupa mengkuadratkan jarak.", "3 kali berarti intensitas bertambah, padahal menjauh membuatnya berkurang.", "9 kali membalik arah perubahan."] },
  { topic: BUNYI, level: "Hard", prompt: "Satu mesin menghasilkan taraf intensitas 60 dB di suatu titik. Jika 10 mesin identik bekerja bersamaan, taraf intensitas di titik itu menjadi …", options: ["70 dB", "600 dB", "61 dB", "80 dB"], answer: 0,
    hint: "TI bertambah 10 log n dB.",
    why: ["Benar: TI = 60 + 10 log 10 = 70 dB.", "600 dB mengalikan 60 dengan 10, padahal yang dikali adalah intensitasnya, bukan desibelnya.", "61 dB menambah 1 dB, bukan 10 log 10 = 10 dB.", "80 dB menambah 20 dB, yaitu 10 log 100 (100 mesin)."] },

  // ---- Cahaya ----
  { topic: CAHAYA, level: "Easy", prompt: "Urutan gelombang elektromagnetik dari panjang gelombang terbesar ke terkecil adalah …", options: ["gelombang radio, inframerah, cahaya tampak, sinar-X", "sinar-X, cahaya tampak, inframerah, gelombang radio", "cahaya tampak, gelombang radio, sinar-X, inframerah", "gelombang radio, sinar-X, inframerah, cahaya tampak"], answer: 0,
    hint: "Frekuensi tinggi berarti panjang gelombang pendek (c = λ f).",
    why: ["Benar: gelombang radio paling panjang, lalu inframerah, cahaya tampak, dan sinar-X paling pendek.", "Urutan ini dari panjang gelombang terkecil ke terbesar.", "Urutan ini tidak mengikuti spektrum elektromagnetik.", "Sinar-X berpanjang gelombang jauh lebih pendek daripada inframerah dan cahaya tampak."] },
  { topic: CAHAYA, level: "Medium", prompt: "Cahaya dari udara (n = 1) memasuki kaca (n = 1.5) dengan sudut datang 30°. Nilai sin θ₂ (sudut bias) adalah …", options: ["1/3", "3/4", "1/2", "2/3"], answer: 0,
    hint: "n₁ sin θ₁ = n₂ sin θ₂.",
    why: ["Benar: sin θ₂ = (1 · sin 30°) / 1.5 = 0.5 / 1.5 = 1/3.", "3/4 mengalikan 1.5 dengan sin 30°, bukan membagi.", "1/2 menganggap tidak ada pembiasan (θ₂ = θ₁).", "2/3 memakai 1/n tanpa mengalikan sin 30°."] },
  { topic: CAHAYA, level: "Medium", prompt: "Benda berada 30 cm di depan lensa cembung berfokus 10 cm. Jarak bayangan dari lensa adalah …", options: ["15 cm", "7.5 cm", "20 cm", "30 cm"], answer: 0,
    hint: "1/s′ = 1/f − 1/s.",
    why: ["Benar: 1/s′ = 1/10 − 1/30 = 2/30, sehingga s′ = 15 cm.", "7.5 cm berasal dari menjumlahkan 1/10 + 1/30, padahal harus dikurangkan.", "20 cm adalah jarak bayangan jika bendanya berada 20 cm (2f), bukan 30 cm.", "30 cm hanya mengulang jarak benda. Bayangan sama jauh dengan benda hanya jika s = 2f = 20 cm."] },
  { topic: CAHAYA, level: "Medium", prompt: "Cermin cekung berjari-jari 40 cm. Benda berada 30 cm di depan cermin. Bayangan yang terbentuk bersifat …", options: ["nyata, terbalik, diperbesar", "maya, tegak, diperbesar", "nyata, terbalik, diperkecil", "maya, tegak, diperkecil"], answer: 0,
    hint: "f = R/2 = 20 cm. Benda berada di antara f dan 2f.",
    why: ["Benar: 1/s′ = 1/20 − 1/30 = 1/60, sehingga s′ = 60 cm (nyata) dan M = 2 (terbalik, diperbesar).", "Bayangan maya dan tegak hanya terbentuk jika benda berada di dalam titik fokus.", "Diperkecil terjadi jika benda berada di luar 2f.", "Bayangan maya diperkecil adalah sifat cermin cembung."] },
  { topic: CAHAYA, level: "Hard", prompt: "Cermin cembung selalu membentuk bayangan yang bersifat …", options: ["maya, tegak, diperkecil", "nyata, terbalik, diperkecil", "maya, tegak, diperbesar", "nyata, tegak, sama besar"], answer: 0,
    hint: "Cermin cembung adalah cermin penyebar dengan f negatif.",
    why: ["Benar: untuk f negatif, s′ selalu negatif (maya) dan |s′| < s, sehingga tegak dan diperkecil.", "Bayangan nyata tidak mungkin terbentuk oleh cermin penyebar.", "Diperbesar hanya mungkin pada cermin cekung atau lensa cembung.", "Bayangan nyata selalu terbalik, bukan tegak."] },
  { topic: CAHAYA, level: "Hard", prompt: "Penderita rabun jauh (miopi) hanya dapat melihat jelas benda sampai 100 cm. Kacamata yang diperlukan agar dapat melihat jauh adalah lensa …", options: ["cekung, −1 dioptri", "cembung, +1 dioptri", "cekung, −4 dioptri", "cembung, +4 dioptri"], answer: 0,
    hint: "Lensa harus membentuk bayangan maya benda jauh pada titik jauh mata, sehingga f = −100 cm.",
    why: ["Benar: f = −100 cm = −1 m, sehingga P = 1/f = −1 dioptri (lensa cekung).", "Lensa cembung dipakai penderita rabun dekat (hipermetropi).", "−4 dioptri memakai 25 cm (titik dekat normal), padahal rabun jauh memakai titik jauh.", "Lensa cembung +4 dioptri adalah kacamata baca untuk rabun dekat."] },
  { topic: CAHAYA, level: "Hard", prompt: "Cahaya merambat dari kaca (n = 1.5) ke udara. Pemantulan sempurna dapat terjadi jika sudut datang …", options: ["lebih besar daripada sudut kritis (sekitar 42°)", "lebih kecil daripada sudut kritis (sekitar 42°)", "sama dengan 0°", "lebih besar daripada 90°"], answer: 0,
    hint: "Sudut kritis dari sin θc = n₂ / n₁ = 1 / 1.5.",
    why: ["Benar: sin θc = 1/1.5 menghasilkan θc ≈ 41.8°. Di atas sudut itu tidak ada sinar bias, semuanya dipantulkan.", "Jika sudut datang di bawah sudut kritis, sebagian cahaya masih dibiaskan ke udara.", "Pada sudut datang 0° cahaya diteruskan tanpa membelok.", "Sudut datang tidak dapat lebih dari 90°."] },
];

export const gelombang = { topics, questions };