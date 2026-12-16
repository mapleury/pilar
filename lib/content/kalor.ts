import type { Question, Topic } from "../data";

/** Fisika, Kalor dan Termodinamika: kalor dan perpindahannya, pemanasan global, gas ideal, termodinamika. Indeks topik Fisika: 11 sampai 14. */
export const KALOR = 11;
export const PEMANASAN = 12;
export const GAS_IDEAL = 13;
export const TERMODINAMIKA = 14;

const topics: Topic[] = [
  {
    title: "Kalor dan Perpindahannya",
    summary: "Kalor untuk mengubah suhu dan wujud, asas Black, pemuaian, dan perpindahan kalor.",
    explain: [
      "Kalor adalah energi yang berpindah karena perbedaan suhu (satuan joule). Kalor untuk mengubah suhu: Q = m·c·ΔT. Kalor untuk berubah wujud pada suhu tetap: Q = m·L (kalor lebur atau kalor uap). Untuk air: c = 4200 J/kg·K, es 2100 J/kg·K, L lebur 336 000 J/kg, L uap 2.26 × 10⁶ J/kg.",
      "Asas Black: kalor yang dilepas benda bersuhu tinggi sama dengan kalor yang diterima benda bersuhu rendah pada sistem terisolasi. Suhu campuran dua zat: T = (m₁c₁T₁ + m₂c₂T₂) / (m₁c₁ + m₂c₂). Pemuaian panjang ΔL = L₀·α·ΔT, pemuaian volume ΔV = V₀·γ·ΔT dengan γ = 3α.",
      "Perpindahan kalor: konduksi (melalui zat padat tanpa perpindahan partikel, H = k·A·ΔT/L), konveksi (bersama aliran zat cair atau gas), dan radiasi (gelombang elektromagnetik, tanpa medium, P = e·σ·A·T⁴).",
    ],
    formulas: ["Q = m · c · ΔT", "Q = m · L", "Asas Black: Q_lepas = Q_terima", "ΔL = L₀ · α · ΔT,  ΔV = V₀ · γ · ΔT,  γ = 3α", "Konduksi: H = k · A · ΔT / L", "Radiasi: P = e · σ · A · T⁴", "Air: c = 4200 J/kg·K, L_lebur = 336 000 J/kg, L_uap = 2.26 × 10⁶ J/kg"],
    instructions: "Atur massa es (mulai −10 °C), lalu tambahkan kalor Q. Bagian mendatar pada kurva adalah perubahan wujud: suhu tetap walaupun kalor terus bertambah.",
    example: {
      problem: "Berapa kalor yang diperlukan untuk mengubah 0.5 kg es −10 °C menjadi air 20 °C?",
      steps: ["Memanaskan es sampai 0 °C: 0.5 · 2100 · 10 = 10 500 J.", "Melebur: 0.5 · 336 000 = 168 000 J.", "Memanaskan air sampai 20 °C: 0.5 · 4200 · 20 = 42 000 J.", "Total = 10 500 + 168 000 + 42 000 = 220 500 J."],
    },
  },
  {
    title: "Pemanasan Global",
    summary: "Efek rumah kaca: proses, penyebab, dampak, dan cara mengatasinya.",
    explain: [
      "Efek rumah kaca alami: atmosfer meneruskan sebagian besar cahaya tampak dari Matahari ke permukaan Bumi, tetapi gas rumah kaca (uap air, CO₂, CH₄, N₂O) menyerap sebagian radiasi inframerah yang dipancarkan Bumi, lalu memancarkannya kembali ke segala arah termasuk ke permukaan. Tanpa efek ini suhu rata-rata Bumi sekitar −18 °C, dengan efek ini sekitar 15 °C.",
      "Pemanasan global adalah naiknya suhu rata-rata Bumi akibat meningkatnya konsentrasi gas rumah kaca, terutama dari pembakaran bahan bakar fosil, penggundulan hutan, serta peternakan dan pertanian (metana). Dampaknya: mencairnya es kutub, naiknya permukaan laut, perubahan pola cuaca, dan gelombang panas.",
      "Cara mengatasinya: mengurangi emisi (energi terbarukan, efisiensi energi, transportasi umum), menjaga dan menanam hutan, serta beradaptasi dengan perubahan iklim. Pada model satu lapisan atmosfer yang sangat sederhana, makin besar bagian inframerah yang diserap atmosfer (ε), makin tinggi suhu permukaan.",
    ],
    formulas: ["Suhu tanpa atmosfer ≈ 255 K (−18 °C)", "Model sederhana: T_permukaan = 255 K × (2 / (2 − ε))^¼", "Gas rumah kaca: H₂O, CO₂, CH₄, N₂O", "Matahari: cahaya tampak (diteruskan).  Bumi: inframerah (diserap)"],
    instructions: "Geser penyerapan inframerah ε. Panah kuning masuk dari Matahari, panah merah keluar dari Bumi, dan panah merah muda yang kembali ke bawah adalah inframerah yang dipancarkan ulang atmosfer. Ini hanya model sangat sederhana untuk melihat arah pengaruhnya.",
    example: {
      problem: "Dengan model sederhana, hitung suhu permukaan Bumi untuk ε = 0.78 dan untuk ε = 0.82.",
      steps: ["ε = 0.78: T = 255 · (2 / 1.22)^¼ ≈ 255 · 1.1315 ≈ 288.5 K (sekitar 15 °C).", "ε = 0.82: T = 255 · (2 / 1.18)^¼ ≈ 255 · 1.1410 ≈ 291.0 K (sekitar 18 °C).", "Kenaikan ε sebesar 0.04 menaikkan suhu sekitar 2.4 K."],
    },
  },
  {
    title: "Gas Ideal",
    summary: "Persamaan gas ideal, hukum Boyle, Gay-Lussac, Boyle–Gay Lussac, dan teori kinetik.",
    explain: [
      "Gas ideal: partikelnya sangat kecil dibanding ruangnya, bergerak acak, dan tidak ada gaya antarpartikel kecuali saat tumbukan lenting. Pada ruang tertutup berlaku P·V = n·R·T = N·k·T, dengan suhu T dalam kelvin (T = t + 273) dan R = 8.314 J/mol·K.",
      "Hukum Boyle (T tetap): P₁V₁ = P₂V₂. Hukum Gay-Lussac (V tetap): P₁/T₁ = P₂/T₂. Hukum Charles (P tetap): V₁/T₁ = V₂/T₂. Gabungannya (hukum Boyle–Gay Lussac) untuk jumlah gas tetap: P₁V₁/T₁ = P₂V₂/T₂.",
      "Menurut teori kinetik, tekanan gas berasal dari tumbukan partikel dengan dinding. Energi kinetik rata-rata satu partikel gas monoatomik Ek = (3/2)·k·T, dan energi dalam n mol U = (3/2)·n·R·T. Suhu yang lebih tinggi berarti partikel bergerak lebih cepat.",
    ],
    formulas: ["P · V = n · R · T = N · k · T", "Boyle (T tetap): P₁V₁ = P₂V₂", "Gay-Lussac (V tetap): P₁ / T₁ = P₂ / T₂", "Charles (P tetap): V₁ / T₁ = V₂ / T₂", "P₁V₁ / T₁ = P₂V₂ / T₂", "Ek = (3/2) k T,  U = (3/2) n R T (monoatomik)", "T (K) = t (°C) + 273"],
    instructions: "Atur suhu dan volume wadah (jumlah gas tetap) dan lihat tekanan berubah. Titik-titik adalah partikel gas, dan bergerak lebih cepat saat suhu naik.",
    example: {
      problem: "Gas bervolume 2 L, bersuhu 300 K, dan bertekanan 1.0 × 10⁵ Pa dipanaskan hingga 450 K pada volume tetap. Berapa tekanan akhirnya?",
      steps: ["Volume tetap, sehingga P₁/T₁ = P₂/T₂.", "P₂ = P₁ · T₂ / T₁ = 1.0 × 10⁵ · 450 / 300.", "P₂ = 1.5 × 10⁵ Pa."],
    },
  },
  {
    title: "Termodinamika",
    summary: "Usaha, hukum I dan II, empat proses termodinamika, dan mesin kalor.",
    explain: [
      "Usaha gas pada tekanan tetap W = P·ΔV, dan secara umum sama dengan luas di bawah kurva pada diagram P–V. Gas memuai: W positif (gas melakukan usaha). Hukum I Termodinamika: ΔU = Q − W, dengan Q positif jika sistem menerima kalor dan W positif jika sistem melakukan usaha. Untuk gas ideal monoatomik ΔU = (3/2)·n·R·ΔT.",
      "Empat proses: isobarik (P tetap, W = P·ΔV), isokhorik (V tetap, W = 0, Q = ΔU), isotermal (T tetap, ΔU = 0, Q = W), dan adiabatik (Q = 0, W = −ΔU). Pada diagram P–V, kurva adiabatik lebih curam daripada isotermal.",
      "Hukum II Termodinamika: kalor tidak mengalir spontan dari benda dingin ke benda panas, dan tidak ada mesin yang mengubah seluruh kalor menjadi usaha. Mesin kalor menyerap Q_H dari reservoir panas, melakukan usaha W, dan membuang Q_C: W = Q_H − Q_C dan η = W/Q_H. Efisiensi maksimum mesin Carnot η = 1 − T_C/T_H dengan suhu dalam kelvin.",
    ],
    formulas: ["ΔU = Q − W", "Isobarik: W = P · ΔV", "Isokhorik: W = 0,  Q = ΔU", "Isotermal: ΔU = 0,  Q = W", "Adiabatik: Q = 0,  W = −ΔU", "ΔU = (3/2) n R ΔT  (monoatomik)", "η = W / Q_H = 1 − Q_C / Q_H,   Carnot: η = 1 − T_C / T_H"],
    instructions: "Pilih jenis proses dan atur volume akhir (untuk isokhorik, tekanan akhir). Kurva biru adalah proses pada diagram P–V dan luas di bawahnya adalah usaha. Perhatikan W, Q, dan ΔU pada panel.",
    example: {
      problem: "Gas ideal monoatomik memuai isobarik pada tekanan 2 × 10⁵ Pa dari 2 L ke 5 L. Tentukan usaha, perubahan energi dalam, dan kalor yang diserap.",
      steps: ["Usaha: W = P · ΔV = 2 × 10⁵ · 3 × 10⁻³ = 600 J.", "Energi dalam: ΔU = (3/2) · P · ΔV = 900 J.", "Kalor: Q = ΔU + W = 900 + 600 = 1500 J."],
    },
  },
];

const questions: Question[] = [
  { type: "multi", topic: KALOR, level: "Medium", prompt: "Manakah yang termasuk perpindahan kalor secara konveksi?", options: ["Air mendidih berputar naik turun di dalam panci", "Angin laut bertiup ke darat pada siang hari", "Ujung sendok logam ikut panas di dalam sup", "Panas Matahari sampai ke Bumi"], answers: [0, 1],
    hint: "Pada konveksi, zatnya sendiri ikut berpindah.",
    why: ["Benar: air panas naik dan air dingin turun sambil membawa kalor.", "Benar: udara hangat di darat naik dan digantikan udara dari laut.", "Ini konduksi: kalor merambat tanpa perpindahan zat.", "Ini radiasi: tidak memerlukan medium."] },
  // ---- Kalor dan perpindahannya ----
  { topic: KALOR, level: "Easy", prompt: "Kalor yang diperlukan untuk memanaskan 2 kg air dari 20 °C menjadi 70 °C (c = 4200 J/kg·K) adalah …", options: ["420 000 J", "8 400 J", "294 000 J", "42 000 J"], answer: 0,
    hint: "Q = m · c · ΔT.",
    why: ["Benar: Q = 2 · 4200 · 50 = 420 000 J.", "8 400 J hanya m · c, lupa mengalikan ΔT.", "294 000 J memakai suhu akhir 70 °C sebagai ΔT dan melupakan massa.", "42 000 J kehilangan satu angka nol."] },
  { topic: KALOR, level: "Easy", prompt: "Pada grafik suhu terhadap kalor yang diberikan pada es, bagian mendatar menunjukkan …", options: ["perubahan wujud, suhu tetap walaupun kalor terus diberikan", "kalor berhenti diserap oleh zat", "zat memiliki kalor jenis nol", "zat sedang memuai"], answer: 0,
    hint: "Kalor lebur dipakai untuk mengubah ikatan antarpartikel, bukan menaikkan suhu.",
    why: ["Benar: selama melebur atau mendidih, kalor dipakai mengubah wujud sehingga suhu tetap.", "Kalor tetap diserap, justru dipakai untuk mengubah wujud.", "Kalor jenis tidak nol, hanya saja suhu tidak berubah selama perubahan wujud.", "Pemuaian tidak ditunjukkan oleh bagian mendatar kurva."] },
  { topic: KALOR, level: "Medium", prompt: "Sebanyak 200 g air bersuhu 80 °C dicampur dengan 300 g air bersuhu 20 °C. Suhu campuran adalah …", options: ["44 °C", "50 °C", "56 °C", "60 °C"], answer: 0,
    hint: "Kalor lepas = kalor terima. Campuran lebih dekat ke suhu air yang lebih banyak.",
    why: ["Benar: T = (200 · 80 + 300 · 20) / 500 = 22 000 / 500 = 44 °C.", "50 °C adalah rata-rata biasa kedua suhu, mengabaikan perbedaan massa.", "56 °C diperoleh bila massa kedua air tertukar.", "60 °C tidak mungkin: air yang lebih banyak bersuhu 20 °C, sehingga hasilnya harus di bawah 50 °C."] },
  { topic: KALOR, level: "Medium", prompt: "Batang logam sepanjang 2 m (α = 1.2 × 10⁻⁵ /°C) dipanaskan sehingga suhunya naik 50 °C. Pertambahan panjang batang adalah …", options: ["1.2 mm", "0.12 mm", "12 mm", "2.4 mm"], answer: 0,
    hint: "ΔL = L₀ · α · ΔT.",
    why: ["Benar: ΔL = 2 · 1.2 × 10⁻⁵ · 50 = 1.2 × 10⁻³ m = 1.2 mm.", "0.12 mm salah menggeser koma.", "12 mm kelebihan satu angka nol.", "2.4 mm menggandakan hasil yang benar."] },
  { topic: KALOR, level: "Easy", prompt: "Kalor dari Matahari sampai ke Bumi melalui ruang hampa dengan cara …", options: ["radiasi", "konduksi", "konveksi", "konduksi dan konveksi"], answer: 0,
    hint: "Di ruang hampa tidak ada medium.",
    why: ["Benar: radiasi tidak memerlukan medium karena berupa gelombang elektromagnetik.", "Konduksi memerlukan zat perantara yang bersentuhan.", "Konveksi memerlukan zat alir yang berpindah.", "Keduanya memerlukan medium, sedangkan ruang hampa tidak memilikinya."] },
  { topic: KALOR, level: "Hard", prompt: "Dinding seluas 10 m², tebal 0.2 m, dan konduktivitas 0.8 W/m·K memiliki suhu 30 °C di satu sisi dan 20 °C di sisi lain. Laju perpindahan kalor melalui dinding adalah …", options: ["400 W", "40 W", "16 W", "4 000 W"], answer: 0,
    hint: "H = k · A · ΔT / L.",
    why: ["Benar: H = 0.8 · 10 · 10 / 0.2 = 400 W.", "40 W muncul jika tebal dinding dianggap 2 m.", "16 W mengalikan dengan tebal (0.8 · 10 · 10 · 0.2), bukan membagi.", "4 000 W memakai ΔT = 100 °C."] },
  { topic: KALOR, level: "Hard", prompt: "Sebanyak 0.1 kg es bersuhu 0 °C dimasukkan ke 0.5 kg air bersuhu 40 °C (c = 4200 J/kg·K, L lebur = 336 000 J/kg). Suhu akhir campuran adalah …", options: ["20 °C", "33.3 °C", "0 °C", "40 °C"], answer: 0,
    hint: "Bandingkan dulu kalor yang tersedia dari air dengan kalor yang diperlukan untuk melebur seluruh es.",
    why: ["Benar: kalor dari air sampai 0 °C = 84 000 J, lebih dari 33 600 J untuk melebur es. Sisa 50 400 J memanaskan 0.6 kg air: T = 50 400 / (0.6 · 4200) = 20 °C.", "33.3 °C mengabaikan kalor lebur es.", "0 °C berlaku jika kalor air tidak cukup, padahal 84 000 J > 33 600 J.", "40 °C berarti air tidak melepas kalor sedikit pun."] },

  // ---- Pemanasan global ----
  { topic: PEMANASAN, level: "Easy", prompt: "Gas berikut yang termasuk gas rumah kaca adalah …", options: ["karbon dioksida (CO₂)", "oksigen (O₂)", "nitrogen (N₂)", "argon (Ar)"], answer: 0,
    hint: "Gas rumah kaca menyerap radiasi inframerah.",
    why: ["Benar: CO₂ menyerap inframerah dan memancarkannya kembali.", "O₂ tidak menyerap inframerah secara berarti.", "N₂ tidak menyerap inframerah secara berarti.", "Argon adalah gas mulia dan tidak menyerap inframerah."] },
  { topic: PEMANASAN, level: "Easy", prompt: "Penyebab utama meningkatnya konsentrasi CO₂ di atmosfer sejak revolusi industri adalah …", options: ["pembakaran bahan bakar fosil dan penggundulan hutan", "letusan gunung berapi", "pasang surut air laut", "erosi pantai"], answer: 0,
    hint: "Perhatikan aktivitas manusia.",
    why: ["Benar: pembakaran batu bara, minyak, dan gas serta hilangnya hutan menambah CO₂ dan mengurangi penyerapnya.", "Gunung berapi menyumbang CO₂ jauh lebih sedikit daripada aktivitas manusia.", "Pasang surut tidak menambah gas rumah kaca.", "Erosi pantai tidak menambah gas rumah kaca."] },
  { topic: PEMANASAN, level: "Medium", prompt: "Mengapa atmosfer membuat permukaan Bumi lebih hangat dibandingkan tanpa atmosfer?", options: ["Gas rumah kaca menyerap inframerah dari Bumi dan memancarkan sebagian kembali ke permukaan", "Atmosfer memantulkan seluruh cahaya tampak kembali ke luar angkasa", "Atmosfer menghasilkan panas sendiri", "Atmosfer menghalangi seluruh radiasi Matahari"], answer: 0,
    hint: "Cahaya tampak masuk, inframerah tertahan.",
    why: ["Benar: sebagian inframerah dipancarkan balik ke permukaan sehingga suhu permukaan lebih tinggi.", "Atmosfer meneruskan sebagian besar cahaya tampak, tidak memantulkan seluruhnya.", "Atmosfer tidak menghasilkan panas sendiri.", "Jika seluruh radiasi Matahari terhalang, Bumi akan menjadi sangat dingin."] },
  { topic: PEMANASAN, level: "Medium", prompt: "Penguatan efek rumah kaca paling mungkin menyebabkan …", options: ["kenaikan suhu rata-rata dan permukaan laut", "penurunan kadar CO₂ di atmosfer", "penebalan lapisan ozon", "penurunan suhu rata-rata Bumi"], answer: 0,
    hint: "Lebih banyak inframerah tertahan.",
    why: ["Benar: suhu naik, es mencair, dan air laut memuai sehingga permukaan laut naik.", "Penguatan efek rumah kaca berasal dari bertambahnya gas rumah kaca, bukan berkurangnya CO₂.", "Penipisan atau penebalan ozon adalah masalah yang berbeda.", "Efek yang makin kuat menahan lebih banyak panas, bukan mendinginkan."] },
  { topic: PEMANASAN, level: "Hard", prompt: "Pada grafik, suhu rata-rata global dan kadar CO₂ sama-sama naik selama puluhan tahun. Kesimpulan yang paling tepat adalah …", options: ["Keduanya berkorelasi, dan mekanisme efek rumah kaca menjelaskan hubungan sebab-akibatnya", "Naiknya suhu membuktikan kadar CO₂ pasti turun", "Tidak ada hubungan karena keduanya hanya naik bersamaan", "Korelasi tidak pernah dapat dipakai sebagai bukti sehingga data itu tidak berguna"], answer: 0,
    hint: "Korelasi ditambah mekanisme fisika yang diketahui lebih kuat daripada korelasi saja.",
    why: ["Benar: korelasi data didukung mekanisme fisika (penyerapan inframerah oleh CO₂), sehingga kesimpulan sebab-akibatnya kuat.", "Kenyataannya kedua nilai naik bersamaan, bukan berlawanan.", "Naik bersamaan justru menunjukkan korelasi yang layak diselidiki.", "Korelasi tidak cukup sendirian, tetapi tetap menjadi bukti yang berguna bila ada mekanismenya."] },
  { topic: PEMANASAN, level: "Hard", prompt: "Pada model sederhana T = 255 (2/(2 − ε))^¼ K, jika ε naik dari 0.78 menjadi 0.82, suhu permukaan …", options: ["naik sekitar 2–3 K", "turun sekitar 2–3 K", "tidak berubah", "naik sekitar 20 K"], answer: 0,
    hint: "Hitung T untuk kedua nilai ε. Penyebut 2 − ε mengecil saat ε naik.",
    why: ["Benar: T naik dari sekitar 288.5 K menjadi sekitar 291.0 K.", "Penyebut mengecil, sehingga T bertambah, bukan berkurang.", "ε muncul dalam rumus, sehingga perubahannya memengaruhi T.", "20 K terlalu besar: perubahan ε hanya 0.04."] },

  // ---- Gas ideal ----
  { topic: GAS_IDEAL, level: "Easy", prompt: "Hukum Boyle berlaku untuk gas dalam ruang tertutup jika …", options: ["suhu dan jumlah gas tetap", "tekanan dan jumlah gas tetap", "volume dan jumlah gas tetap", "energi dalam gas bertambah"], answer: 0,
    hint: "P₁V₁ = P₂V₂.",
    why: ["Benar: Boyle berlaku pada proses isotermal untuk jumlah gas tetap.", "Pada tekanan tetap berlaku hukum Charles (V ∝ T).", "Pada volume tetap berlaku hukum Gay-Lussac (P ∝ T).", "Boyle tidak mensyaratkan perubahan energi dalam."] },
  { topic: GAS_IDEAL, level: "Easy", prompt: "Suhu 27 °C bila dinyatakan dalam kelvin adalah …", options: ["300 K", "246 K", "27 K", "373 K"], answer: 0,
    hint: "T = t + 273.",
    why: ["Benar: 27 + 273 = 300 K.", "246 K mengurangkan 273 dari 27, bukan menambahkan.", "27 K tidak mengonversi satuan.", "373 K adalah titik didih air dalam kelvin."] },
  { topic: GAS_IDEAL, level: "Medium", prompt: "Gas dalam ruang tertutup bervolume 4 L dan bertekanan 2 atm dimampatkan secara isotermal hingga volumenya 1 L. Tekanan akhirnya adalah …", options: ["8 atm", "0.5 atm", "2 atm", "6 atm"], answer: 0,
    hint: "P₁V₁ = P₂V₂.",
    why: ["Benar: P₂ = 2 · 4 / 1 = 8 atm.", "0.5 atm membagi 2 dengan 4 sehingga tekanan turun, padahal volumenya mengecil.", "2 atm menganggap tekanan tidak berubah.", "6 atm menjumlahkan selisih volume ke tekanan."] },
  { topic: GAS_IDEAL, level: "Medium", prompt: "Gas dengan volume tetap bersuhu 300 K dan bertekanan 1 atm dipanaskan sampai tekanannya 2 atm. Suhu akhirnya adalah …", options: ["600 K", "150 K", "302 K", "900 K"], answer: 0,
    hint: "P₁/T₁ = P₂/T₂ pada volume tetap.",
    why: ["Benar: T₂ = 300 · 2 / 1 = 600 K.", "150 K membagi suhu dengan 2, padahal tekanan bertambah.", "302 K menambahkan selisih tekanan ke suhu.", "900 K melipattigakan suhu, padahal tekanan hanya dua kali."] },
  { topic: GAS_IDEAL, level: "Hard", prompt: "Gas dalam balon bervolume 2 L, bersuhu 27 °C, dan bertekanan 1 atm naik ke tempat yang bertekanan 0.5 atm dan bersuhu −3 °C. Volume gas sekarang adalah …", options: ["3.6 L", "4.0 L", "2.0 L", "4.4 L"], answer: 0,
    hint: "P₁V₁/T₁ = P₂V₂/T₂ dengan suhu dalam kelvin (300 K dan 270 K).",
    why: ["Benar: V₂ = 2 · (1/0.5) · (270/300) = 3.6 L.", "4.0 L hanya memakai perubahan tekanan dan mengabaikan suhu.", "2.0 L menganggap volume tidak berubah.", "4.4 L membalik perbandingan suhu (300/270)."] },
  { topic: GAS_IDEAL, level: "Hard", prompt: "Suhu mutlak gas ideal monoatomik dijadikan 4 kali semula. Energi kinetik rata-rata partikelnya menjadi …", options: ["4 kali semula", "2 kali semula", "16 kali semula", "8 kali semula"], answer: 0,
    hint: "Ek = (3/2) k T.",
    why: ["Benar: Ek sebanding dengan T, sehingga menjadi 4 kali.", "2 kali adalah perubahan laju rata-rata partikel (√4).", "16 kali mengkuadratkan perubahan suhu.", "8 kali tidak sesuai dengan hubungan Ek ∝ T."] },

  // ---- Termodinamika ----
  { topic: TERMODINAMIKA, level: "Easy", prompt: "Hukum I Termodinamika dinyatakan sebagai (W = usaha oleh sistem) …", options: ["ΔU = Q − W", "ΔU = Q × W", "ΔU = W / Q", "ΔU = Q − W²"], answer: 0,
    hint: "Kalor yang diserap dipakai untuk menambah energi dalam dan melakukan usaha.",
    why: ["Benar: Q = ΔU + W, sehingga ΔU = Q − W.", "Perkalian tidak mewakili kekekalan energi.", "Pembagian tidak mewakili kekekalan energi.", "Usaha tidak dikuadratkan dalam hukum I."] },
  { topic: TERMODINAMIKA, level: "Easy", prompt: "Pada proses isokhorik, usaha yang dilakukan gas adalah …", options: ["nol", "P · ΔV", "nRT ln (V₂/V₁)", "−ΔU"], answer: 0,
    hint: "Isokhorik berarti volume tetap.",
    why: ["Benar: tanpa perubahan volume, W = P · ΔV = 0.", "P · ΔV adalah usaha isobarik.", "nRT ln (V₂/V₁) adalah usaha isotermal.", "W = −ΔU adalah ciri proses adiabatik."] },
  { topic: TERMODINAMIKA, level: "Medium", prompt: "Gas menerima kalor 500 J dan melakukan usaha 200 J. Perubahan energi dalam gas adalah …", options: ["300 J", "700 J", "−300 J", "100 000 J"], answer: 0,
    hint: "ΔU = Q − W.",
    why: ["Benar: ΔU = 500 − 200 = 300 J.", "700 J menjumlahkan Q dan W.", "−300 J membalik tanda: energi dalam bertambah karena kalor yang masuk lebih besar daripada usaha.", "100 000 J mengalikan Q dan W."] },
  { topic: TERMODINAMIKA, level: "Medium", prompt: "Gas ideal memuai isobarik pada tekanan 1.5 × 10⁵ Pa dari 2 × 10⁻³ m³ menjadi 6 × 10⁻³ m³. Usaha yang dilakukan gas adalah …", options: ["600 J", "300 J", "900 J", "1 200 J"], answer: 0,
    hint: "W = P · ΔV.",
    why: ["Benar: W = 1.5 × 10⁵ · 4 × 10⁻³ = 600 J.", "300 J setengah dari hasil benar, seperti menghitung luas segitiga.", "900 J memakai P · V akhir (1.5 × 10⁵ · 6 × 10⁻³).", "1 200 J menggandakan hasil yang benar."] },
  { topic: TERMODINAMIKA, level: "Medium", prompt: "Pernyataan yang benar tentang proses adiabatik adalah …", options: ["Q = 0, sehingga usaha oleh gas diambil dari penurunan energi dalam", "ΔU = 0 sehingga suhu tetap", "W = 0 karena volume tetap", "Suhu gas selalu tetap"], answer: 0,
    hint: "Adiabatik berarti tidak ada pertukaran kalor.",
    why: ["Benar: Q = 0, maka W = −ΔU, sehingga gas yang memuai mendingin.", "ΔU = 0 adalah ciri proses isotermal pada gas ideal.", "W = 0 adalah ciri proses isokhorik.", "Suhu tetap adalah proses isotermal."] },
  { topic: TERMODINAMIKA, level: "Hard", prompt: "Mesin Carnot bekerja di antara reservoir bersuhu 600 K dan 300 K. Efisiensi maksimumnya adalah …", options: ["50%", "100%", "200%", "33%"], answer: 0,
    hint: "η = 1 − T_C / T_H dengan suhu dalam kelvin.",
    why: ["Benar: η = 1 − 300/600 = 0.5 = 50%.", "100% tidak mungkin dicapai oleh mesin kalor nyata maupun ideal.", "Efisiensi tidak pernah lebih dari 100%.", "33% memakai (T_H − T_C) / (T_H + T_C), bukan rumus Carnot."] },
  { topic: TERMODINAMIKA, level: "Hard", prompt: "Sebuah mesin menyerap 800 J kalor dari reservoir panas dan membuang 600 J ke reservoir dingin. Usaha dan efisiensi mesin adalah …", options: ["200 J dan 25%", "1 400 J dan 175%", "200 J dan 75%", "600 J dan 75%"], answer: 0,
    hint: "W = Q_H − Q_C, η = W / Q_H.",
    why: ["Benar: W = 800 − 600 = 200 J, η = 200 / 800 = 25%.", "1 400 J menjumlahkan kalor masuk dan keluar, dan efisiensi tidak mungkin lebih dari 100%.", "Usahanya benar, tetapi 75% adalah Q_C / Q_H, bukan efisiensi.", "600 J adalah kalor yang dibuang, bukan usaha."] },
];

export const kalor = { topics, questions };