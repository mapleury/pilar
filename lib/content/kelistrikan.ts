import type { Question, Topic } from "../data";

/** Fisika, Kelistrikan: listrik statis dan rangkaian arus searah. Indeks topik Fisika: 15 dan 16. */
export const LISTRIK_STATIS = 15;
export const ARUS_SEARAH = 16;

const topics: Topic[] = [
  {
    title: "Listrik Statis",
    summary: "Hukum Coulomb, medan listrik, potensial listrik, dan penerapannya.",
    explain: [
      "Muatan listrik ada dua jenis: positif dan negatif. Muatan sejenis tolak-menolak, muatan berlainan jenis tarik-menarik. Benda dapat bermuatan melalui gesekan, kontak, atau induksi. Satuan muatan coulomb (C), dan muatan elektron e = 1.6 × 10⁻¹⁹ C. Hukum Coulomb: F = k·q₁·q₂/r² dengan k = 9 × 10⁹ N·m²/C².",
      "Medan listrik E = F/q (N/C), dan untuk muatan titik E = k·Q/r². Arahnya menjauhi muatan positif dan menuju muatan negatif. Potensial listrik V = k·Q/r (skalar, volt), dan usaha memindahkan muatan W = q·ΔV. Pada dua pelat sejajar berjarak d dengan beda potensial V, medan listrik E = V/d.",
      "Pada beberapa muatan, gaya dan medan dijumlahkan sebagai vektor, sedangkan potensial dijumlahkan sebagai skalar beserta tandanya. Penerapannya: mesin fotokopi, penyaring debu elektrostatik, penangkal petir, dan kapasitor.",
    ],
    formulas: ["F = k · q₁ · q₂ / r²,   k = 9 × 10⁹ N·m²/C²", "E = F / q = k · Q / r²", "V = k · Q / r,   W = q · ΔV", "Pelat sejajar: E = V / d", "e = 1.6 × 10⁻¹⁹ C,   1 μC = 10⁻⁶ C"],
    instructions: "Atur dua muatan (μC) dan jaraknya. Merah = positif, biru = negatif. Panah gaya saling menjauh jika sejenis dan saling mendekat jika berlainan jenis. Panel juga menunjukkan medan dan potensial di titik tengah.",
    example: {
      problem: "Dua muatan +4 μC dan +9 μC berjarak 30 cm. Tentukan gaya Coulomb di antara keduanya.",
      steps: ["F = k · q₁ · q₂ / r² = 9 × 10⁹ · 4 × 10⁻⁶ · 9 × 10⁻⁶ / (0.3)².", "Pembilang = 9 × 10⁹ · 3.6 × 10⁻¹¹ = 0.324, penyebut = 0.09.", "F = 3.6 N dan bersifat tolak-menolak karena muatannya sejenis."],
    },
  },
  {
    title: "Rangkaian Arus Searah",
    summary: "Hukum Ohm, rangkaian seri dan paralel, hukum Kirchhoff, dan daya listrik.",
    explain: [
      "Kuat arus I = Q/t (ampere) adalah muatan yang melewati penampang tiap sekon. Hukum Ohm: V = I·R. Hambatan kawat R = ρ·L/A. Daya listrik P = V·I = I²·R = V²/R, dan energi W = P·t (misalnya dalam kWh).",
      "Rangkaian seri: arus sama, tegangan terbagi, Rₛ = R₁ + R₂ + …. Rangkaian paralel: tegangan sama, arus terbagi, 1/Rₚ = 1/R₁ + 1/R₂ + …. Rangkaian campuran dihitung bertahap dari bagian yang paling sederhana.",
      "Hukum Kirchhoff I (titik cabang): jumlah arus masuk sama dengan jumlah arus keluar. Hukum Kirchhoff II (loop tertutup): jumlah aljabar beda potensial dalam satu loop sama dengan nol. Sumber bertegangan ε dengan hambatan dalam r: I = ε/(R + r) dan tegangan terminal V = ε − I·r.",
    ],
    formulas: ["V = I · R,   I = Q / t", "R = ρ · L / A", "P = V · I = I² · R = V² / R,   W = P · t", "Seri: Rₛ = R₁ + R₂,  I sama", "Paralel: 1/Rₚ = 1/R₁ + 1/R₂,  V sama", "Kirchhoff I: Σ I_masuk = Σ I_keluar", "Kirchhoff II: Σ ε + Σ I · R = 0,   I = ε / (R + r)"],
    instructions: "Atur tegangan baterai, R₁, R₂, lalu pilih seri atau paralel. Panel menunjukkan hambatan total, arus total, serta arus, tegangan, dan daya tiap resistor. Lampu yang lebih terang berdaya lebih besar.",
    example: {
      problem: "Baterai 12 V dihubungkan dengan R₁ = 4 Ω dan R₂ = 12 Ω. Bandingkan arus total saat dirangkai seri dan paralel.",
      steps: ["Seri: R = 4 + 12 = 16 Ω, sehingga I = 12 / 16 = 0.75 A.", "Paralel: 1/R = 1/4 + 1/12 = 4/12, sehingga R = 3 Ω dan I = 12 / 3 = 4 A.", "Daya total: seri 12 · 0.75 = 9 W, paralel 12 · 4 = 48 W."],
    },
  },
];

const questions: Question[] = [
  // ---- Listrik statis ----
  { topic: LISTRIK_STATIS, level: "Easy", prompt: "Dua muatan listrik sejenis akan …", options: ["tolak-menolak", "tarik-menarik", "tidak berinteraksi", "saling menetralkan"], answer: 0,
    hint: "Positif dengan positif, atau negatif dengan negatif.",
    why: ["Benar: muatan sejenis saling menolak.", "Tarik-menarik terjadi pada muatan berlainan jenis.", "Muatan selalu berinteraksi melalui medan listrik.", "Saling menetralkan terjadi pada muatan berlainan jenis yang bertemu, bukan pada muatan sejenis."] },
  { topic: LISTRIK_STATIS, level: "Medium", prompt: "Dua muatan masing-masing 2 μC dan 3 μC berjarak 30 cm (k = 9 × 10⁹ N·m²/C²). Besar gaya Coulomb di antara keduanya adalah …", options: ["0.6 N", "0.18 N", "0.054 N", "6 N"], answer: 0,
    hint: "F = k q₁ q₂ / r², jangan lupa mengkuadratkan jarak dalam meter.",
    why: ["Benar: F = 9 × 10⁹ · 6 × 10⁻¹² / 0.09 = 0.054 / 0.09 = 0.6 N.", "0.18 N muncul jika jarak tidak dikuadratkan (0.054 / 0.3).", "0.054 N lupa membagi dengan r².", "6 N salah menggeser koma."] },
  { topic: LISTRIK_STATIS, level: "Medium", prompt: "Jarak antara dua muatan titik dijadikan dua kali semula. Gaya Coulomb di antara keduanya menjadi …", options: ["1/4 kali semula", "1/2 kali semula", "2 kali semula", "4 kali semula"], answer: 0,
    hint: "F ∝ 1 / r².",
    why: ["Benar: F berbanding terbalik dengan r², sehingga menjadi 1/2² = 1/4.", "1/2 kali lupa mengkuadratkan jarak.", "2 kali berarti gaya bertambah, padahal jarak yang lebih jauh melemahkan gaya.", "4 kali membalik arah perubahan."] },
  { topic: LISTRIK_STATIS, level: "Medium", prompt: "Muatan uji +2 μC berada di titik yang medan listriknya 5 × 10⁴ N/C. Gaya listrik pada muatan itu adalah …", options: ["0.1 N", "10 N", "4 × 10⁻¹¹ N", "2.5 × 10¹⁰ N"], answer: 0,
    hint: "F = q · E, dengan q dalam coulomb.",
    why: ["Benar: F = 2 × 10⁻⁶ · 5 × 10⁴ = 0.1 N.", "10 N salah mengonversi μC (2 × 10⁻⁴ C).", "4 × 10⁻¹¹ N membagi q dengan E.", "2.5 × 10¹⁰ N membagi E dengan q."] },
  { topic: LISTRIK_STATIS, level: "Medium", prompt: "Dua pelat sejajar berjarak 2 cm memiliki beda potensial 200 V. Kuat medan listrik di antara pelat adalah …", options: ["10 000 N/C", "400 N/C", "100 N/C", "4 N/C"], answer: 0,
    hint: "E = V / d, dengan d dalam meter.",
    why: ["Benar: E = 200 / 0.02 = 10 000 V/m = 10 000 N/C.", "400 mengalikan V dengan 2 (cm tidak dikonversi dengan benar).", "100 memakai jarak 2 (cm) tanpa mengonversi ke meter.", "4 mengalikan V dengan d."] },
  { topic: LISTRIK_STATIS, level: "Hard", prompt: "Titik P berada di tengah antara muatan +Q dan −Q yang berjarak r. Pernyataan yang benar tentang P adalah …", options: ["medan listriknya tidak nol dan berarah dari +Q menuju −Q, sedangkan potensialnya nol", "medan listriknya nol karena kedua muatan saling meniadakan", "medan listriknya tidak nol dan berarah dari −Q menuju +Q", "medan listriknya nol tetapi potensialnya tidak nol"], answer: 0,
    hint: "Medan adalah vektor, potensial adalah skalar. Gambar arah medan dari masing-masing muatan di P.",
    why: ["Benar: medan +Q menjauhi +Q dan medan −Q menuju −Q, keduanya searah sehingga dijumlahkan. Potensial skalarnya +kQ/(r/2) dan −kQ/(r/2), sehingga jumlahnya nol.", "Medan tidak saling meniadakan karena arahnya sama. Itu hanya terjadi bila muatannya sejenis dan sama besar.", "Arahnya terbalik: medan menjauhi muatan positif dan menuju muatan negatif.", "Kenyataannya terbalik: medannya tidak nol, potensialnya nol."] },
  { topic: LISTRIK_STATIS, level: "Hard", prompt: "Besar potensial listrik pada titik berjarak 3 m dari muatan 6 nC (k = 9 × 10⁹ N·m²/C²) adalah …", options: ["18 V", "54 V", "6 V", "162 V"], answer: 0,
    hint: "V = k Q / r, dan 1 nC = 10⁻⁹ C.",
    why: ["Benar: V = 9 × 10⁹ · 6 × 10⁻⁹ / 3 = 18 V.", "54 V adalah kQ tanpa dibagi jarak.", "6 adalah kuat medan listrik kQ/r² dalam N/C, bukan potensial.", "162 V mengalikan kQ dengan jarak."] },

  // ---- Arus searah ----
  { topic: ARUS_SEARAH, level: "Easy", prompt: "Arus 2 A mengalir selama 5 sekon pada suatu penghantar. Muatan yang melewati penampangnya adalah …", options: ["10 C", "2.5 C", "7 C", "0.4 C"], answer: 0,
    hint: "Q = I · t.",
    why: ["Benar: Q = 2 × 5 = 10 C.", "2.5 C membagi 5 dengan 2.", "7 C menjumlahkan arus dan waktu.", "0.4 C membagi 2 dengan 5."] },
  { topic: ARUS_SEARAH, level: "Easy", prompt: "Resistor 20 Ω dihubungkan dengan baterai 12 V. Kuat arus yang mengalir adalah …", options: ["0.6 A", "240 A", "1.67 A", "32 A"], answer: 0,
    hint: "I = V / R.",
    why: ["Benar: I = 12 / 20 = 0.6 A.", "240 A mengalikan V dengan R.", "1.67 A membalik rumus menjadi R / V.", "32 A menjumlahkan V dan R."] },
  { topic: ARUS_SEARAH, level: "Medium", prompt: "Dua resistor 6 Ω dan 3 Ω dirangkai paralel. Hambatan penggantinya adalah …", options: ["2 Ω", "9 Ω", "4.5 Ω", "18 Ω"], answer: 0,
    hint: "1/Rₚ = 1/R₁ + 1/R₂.",
    why: ["Benar: 1/Rₚ = 1/6 + 1/3 = 1/2, sehingga Rₚ = 2 Ω.", "9 Ω adalah hambatan jika dirangkai seri.", "4.5 Ω adalah rata-rata kedua hambatan.", "18 Ω adalah hasil kali kedua hambatan."] },
  { topic: ARUS_SEARAH, level: "Medium", prompt: "Lampu 40 W / 220 V menyala normal selama 5 jam. Energi listrik yang dipakai adalah …", options: ["0.2 kWh", "200 kWh", "8.8 kWh", "1.1 kWh"], answer: 0,
    hint: "W = P · t, dengan P dalam kW dan t dalam jam.",
    why: ["Benar: W = 0.04 kW × 5 h = 0.2 kWh.", "200 kWh lupa mengubah watt menjadi kilowatt.", "8.8 kWh mengalikan daya dengan tegangan (40 × 220 / 1000).", "1.1 kWh mengalikan tegangan dengan waktu (220 × 5 / 1000)."] },
  { topic: ARUS_SEARAH, level: "Hard", prompt: "Resistor 4 Ω dirangkai seri dengan gabungan paralel resistor 6 Ω dan 3 Ω, lalu dihubungkan ke baterai 12 V. Kuat arus total adalah …", options: ["2 A", "3 A", "0.92 A", "6 A"], answer: 0,
    hint: "Hitung dulu hambatan paralel, lalu tambahkan secara seri.",
    why: ["Benar: Rₚ = 2 Ω, R total = 4 + 2 = 6 Ω, sehingga I = 12 / 6 = 2 A.", "3 A hanya memakai resistor 4 Ω (12 / 4).", "0.92 A menjumlahkan semua resistor seolah-olah seri (4 + 6 + 3 = 13 Ω), padahal 6 Ω dan 3 Ω paralel.", "6 A adalah hambatan total, bukan arus."] },
  { topic: ARUS_SEARAH, level: "Hard", prompt: "Di suatu titik cabang, arus masuk 5 A dan 3 A. Arus keluar melalui tiga cabang, dua di antaranya 2 A dan 1 A. Arus pada cabang ketiga adalah …", options: ["5 A", "8 A", "10 A", "2 A"], answer: 0,
    hint: "Hukum Kirchhoff I: arus masuk = arus keluar.",
    why: ["Benar: total masuk 5 + 3 = 8 A, sehingga cabang ketiga = 8 − 2 − 1 = 5 A.", "8 A adalah total arus masuk, bukan arus cabang ketiga.", "10 A menjumlahkan semua arus yang diketahui (5 + 3 + 2).", "2 A mengulang arus salah satu cabang."] },
  { topic: ARUS_SEARAH, level: "Hard", prompt: "Baterai 12 V dengan hambatan dalam 1 Ω dihubungkan ke resistor 5 Ω. Tegangan terminal baterai adalah …", options: ["10 V", "12 V", "2 V", "11 V"], answer: 0,
    hint: "Cari I = ε / (R + r), lalu V = ε − I · r.",
    why: ["Benar: I = 12 / 6 = 2 A, V = 12 − 2 · 1 = 10 V.", "12 V mengabaikan hambatan dalam baterai.", "2 V adalah I · r, penurunan tegangan di dalam baterai.", "11 V memakai arus 1 A, padahal arusnya 2 A."] },
];

export const kelistrikan = { topics, questions };