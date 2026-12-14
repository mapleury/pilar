import type { Question, Topic } from "../data";

/** Fisika, Dinamika: hukum Newton dan jenis gaya, momentum dan impuls, dinamika rotasi. Indeks topik Fisika: 4 sampai 6. g = 10 m/s². */
export const NEWTON = 4;
export const MOMENTUM = 5;
export const ROTASI = 6;

const topics: Topic[] = [
  {
    title: "Hukum Newton dan Jenis Gaya",
    summary: "Hubungan gaya dan gerak, aksi–reaksi, berat, gaya normal, tegangan tali, dan gesekan.",
    explain: [
      "Hukum Newton I: benda tetap diam atau bergerak lurus beraturan jika resultan gaya yang bekerja padanya nol (ΣF = 0). Sifat mempertahankan keadaan ini disebut kelembaman (inersia), dan makin besar massa, makin besar kelembamannya.",
      "Hukum Newton II: percepatan benda sebanding dengan resultan gaya dan berbanding terbalik dengan massanya, ΣF = m·a, searah dengan resultan gaya. Hukum Newton III: jika A memberi gaya aksi pada B, maka B memberi gaya reaksi pada A yang sama besar, berlawanan arah, dan bekerja pada benda yang berbeda.",
      "Jenis gaya: berat w = m·g (ke bawah), gaya normal N (tegak lurus bidang sentuh), tegangan tali T, dan gaya gesek. Gesekan statis menahan benda yang belum bergerak (maksimum μₛ·N), sedangkan gesekan kinetis μₖ·N bekerja saat benda bergerak. Gambarlah diagram gaya sebelum menulis ΣF = m·a, dan perhatikan arahnya.",
    ],
    formulas: ["ΣF = m · a", "Berat: w = m · g  (g = 10 m/s²)", "Gesekan statis maksimum: fₛ = μₛ · N,  kinetis: fₖ = μₖ · N", "Bidang datar: N = m · g", "Aksi–reaksi: F₁₂ = −F₂₁ (pada benda berbeda)"],
    instructions: "Atur massa m, gaya tarik F, dan koefisien gesek μ, lalu geser waktu atau tekan Putar. Selama F tidak melebihi gesekan maksimum, balok diam dan gaya geseknya sama dengan F.",
    example: {
      problem: "Balok 4 kg di lantai datar ditarik gaya mendatar 30 N. Koefisien gesek kinetis 0.5 (g = 10). Tentukan percepatan balok.",
      steps: ["Gaya normal: N = m · g = 4 · 10 = 40 N.", "Gesekan: f = μ · N = 0.5 · 40 = 20 N.", "Karena 30 N > 20 N, balok bergerak: ΣF = 30 − 20 = 10 N.", "Percepatan: a = ΣF / m = 10 / 4 = 2.5 m/s²."],
    },
  },
  {
    title: "Momentum dan Impuls",
    summary: "Momentum, impuls, hukum kekekalan momentum, dan jenis tumbukan.",
    explain: [
      "Momentum p = m·v adalah besaran vektor yang searah dengan kecepatan. Impuls I = F·Δt adalah hasil kali gaya rata-rata dan lama gaya bekerja. Teorema impuls–momentum: I = Δp = m·v₂ − m·v₁.",
      "Hukum kekekalan momentum: jika resultan gaya luar nol, jumlah momentum sebelum dan sesudah tumbukan sama. Pada tumbukan lenting sempurna (e = 1) energi kinetik juga kekal. Pada tumbukan tidak lenting sama sekali (e = 0) kedua benda menyatu dan energi kinetik berkurang. Tumbukan lenting sebagian memiliki 0 < e < 1.",
      "Memperpanjang waktu kontak memperkecil gaya untuk impuls yang sama. Itulah sebabnya penjaga gawang menarik tangannya ke belakang saat menangkap bola, dan mengapa airbag serta zona remuk pada mobil melindungi penumpang.",
    ],
    formulas: ["p = m · v", "I = F · Δt = Δp = m (v₂ − v₁)", "m₁v₁ + m₂v₂ = m₁v₁' + m₂v₂'", "Tidak lenting sama sekali: v' = (m₁v₁ + m₂v₂) / (m₁ + m₂)", "Koefisien restitusi: e = −(v₂' − v₁') / (v₂ − v₁)"],
    instructions: "Atur massa dan kecepatan dua kereta, pilih jenis tumbukan, lalu tekan Sebelum atau Sesudah. Jumlah momentum selalu tetap, sedangkan energi kinetik hanya tetap pada tumbukan lenting.",
    example: {
      problem: "Kereta A 2 kg bergerak 6 m/s menabrak kereta B 4 kg yang diam, lalu keduanya menyatu. Tentukan kecepatan gabungan dan energi kinetik yang hilang.",
      steps: ["Momentum awal = 2 · 6 + 4 · 0 = 12 kg·m/s.", "Kecepatan gabungan v' = 12 / (2 + 4) = 2 m/s.", "EK awal = ½ · 2 · 6² = 36 J, EK akhir = ½ · 6 · 2² = 12 J.", "Energi yang hilang = 36 − 12 = 24 J."],
    },
  },
  {
    title: "Dinamika Rotasi",
    summary: "Momen gaya, momen inersia, hukum Newton untuk rotasi, dan kesetimbangan.",
    explain: [
      "Momen gaya (torsi) menyatakan kemampuan gaya memutar benda terhadap suatu sumbu: τ = F · r · sin θ, dengan r jarak sumbu ke titik kerja gaya. Gaya yang tegak lurus lengan memberi torsi terbesar. Torsi searah jarum jam dan berlawanan arah jarum jam diberi tanda yang berlawanan.",
      "Momen inersia I adalah ukuran kelembaman terhadap rotasi. Untuk partikel I = m·r², dan untuk benda tegar jumlah dari semua partikelnya. Makin jauh massa dari sumbu, makin besar I. Cakram pejal: ½MR², bola pejal: ⅖MR², cincin tipis: MR², batang homogen diputar di tengah: (1/12)ML².",
      "Hukum Newton untuk rotasi: Στ = I · α, dengan α percepatan sudut. Benda berada dalam kesetimbangan jika ΣF = 0 dan Στ = 0, misalnya jungkat-jungkit yang seimbang.",
    ],
    formulas: ["τ = F · r · sin θ", "I = Σ m · r²", "Στ = I · α", "Kesetimbangan: ΣF = 0 dan Στ = 0", "Cakram pejal ½MR², bola pejal ⅖MR², cincin MR², batang (tengah) (1/12)ML²"],
    instructions: "Geser massa dan jarak anak di kedua sisi jungkat-jungkit. Papan miring ke sisi yang torsinya lebih besar. Cari posisi yang membuat torsi total nol.",
    example: {
      problem: "Anak 30 kg duduk 2 m di kiri titik tumpu jungkat-jungkit. Di mana anak 40 kg harus duduk agar seimbang?",
      steps: ["Torsi kiri = 30 · 10 · 2 = 600 N·m.", "Torsi kanan = 40 · 10 · d = 400 d.", "Seimbang: 400 d = 600, sehingga d = 1.5 m di kanan titik tumpu."],
    },
  },
];

const questions: Question[] = [
  // ---- Hukum Newton ----
  { topic: NEWTON, level: "Easy", prompt: "Penumpang bus terdorong ke depan saat bus mengerem mendadak. Peristiwa ini paling tepat dijelaskan oleh …", options: ["hukum Newton I (kelembaman)", "hukum Newton II", "hukum Newton III", "hukum gravitasi Newton"], answer: 0,
    hint: "Tubuh cenderung mempertahankan keadaan geraknya.",
    why: ["Benar: tubuh penumpang cenderung terus bergerak maju walaupun bus melambat.", "Hukum Newton II menghubungkan gaya, massa, dan percepatan, bukan kecenderungan mempertahankan gerak.", "Hukum Newton III membahas pasangan aksi–reaksi, bukan tubuh yang tetap bergerak.", "Hukum gravitasi membahas tarik-menarik antarmassa."] },
  { topic: NEWTON, level: "Easy", prompt: "Gaya aksi dan reaksi pada hukum Newton III …", options: ["sama besar, berlawanan arah, bekerja pada benda yang berbeda", "sama besar, berlawanan arah, bekerja pada benda yang sama", "sama besar, searah, bekerja pada benda yang berbeda", "berbeda besar, berlawanan arah, bekerja pada benda yang berbeda"], answer: 0,
    hint: "Jika keduanya bekerja pada benda yang sama, resultannya selalu nol dan tidak ada yang bisa bergerak.",
    why: ["Benar: aksi dan reaksi sama besar, berlawanan arah, dan bekerja pada dua benda yang berbeda.", "Jika bekerja pada benda yang sama, keduanya saling meniadakan dan benda tak mungkin dipercepat oleh gaya itu.", "Aksi dan reaksi selalu berlawanan arah, bukan searah.", "Besarnya selalu sama, tidak berbeda."] },
  { topic: NEWTON, level: "Medium", prompt: "Benda 5 kg di bidang licin dikenai gaya 20 N ke kanan dan 5 N ke kiri. Percepatan benda adalah …", options: ["3 m/s²", "4 m/s²", "5 m/s²", "1 m/s²"], answer: 0,
    hint: "Hitung dulu resultan gaya, lalu bagi dengan massa.",
    why: ["Benar: ΣF = 20 − 5 = 15 N, sehingga a = 15 / 5 = 3 m/s².", "4 m/s² hanya memakai gaya 20 N dan mengabaikan gaya 5 N yang berlawanan.", "5 m/s² menjumlahkan kedua gaya (25 N), padahal arahnya berlawanan.", "1 m/s² hanya memakai gaya 5 N."] },
  { topic: NEWTON, level: "Medium", prompt: "Balok 2 kg diam di lantai kasar dengan μₛ = 0.4 (g = 10 m/s²). Balok ditarik gaya mendatar 6 N. Gaya gesek yang bekerja adalah …", options: ["6 N", "8 N", "2 N", "0 N"], answer: 0,
    hint: "Bandingkan gaya tarik dengan gesekan statis maksimum μₛ · N.",
    why: ["Benar: gesekan statis maksimum 0.4 · 20 = 8 N, sehingga gaya 6 N belum menggerakkan balok. Gesekan statis menyesuaikan diri sama dengan gaya tarik, yaitu 6 N.", "8 N adalah gesekan statis maksimum, baru bekerja tepat saat balok akan bergerak.", "2 N adalah selisih 8 − 6, bukan gaya gesek.", "Tanpa gesekan balok pasti bergerak, padahal gesekanlah yang menahannya."] },
  { topic: NEWTON, level: "Hard", prompt: "Balok A (3 kg) dan B (2 kg) bersentuhan di lantai licin. Gaya 20 N mendorong A ke kanan sehingga A mendorong B. Gaya kontak antara A dan B adalah …", options: ["8 N", "12 N", "20 N", "10 N"], answer: 0,
    hint: "Cari dulu percepatan sistem, lalu tinjau hanya balok B.",
    why: ["Benar: a = 20 / (3 + 2) = 4 m/s², sehingga gaya pada B = 2 · 4 = 8 N.", "12 N adalah resultan gaya pada A (3 · 4), bukan gaya kontak.", "20 N adalah gaya dorong pada seluruh sistem.", "10 N membagi gaya 20 N sama rata, padahal massanya berbeda."] },
  { topic: NEWTON, level: "Hard", prompt: "Orang bermassa 60 kg berada di dalam lift yang bergerak ke atas dengan percepatan 2 m/s² (g = 10 m/s²). Gaya normal lantai pada orang adalah …", options: ["720 N", "600 N", "480 N", "120 N"], answer: 0,
    hint: "Gambar diagram gaya: N ke atas, berat ke bawah, dan percepatan ke atas.",
    why: ["Benar: N − m·g = m·a, sehingga N = m (g + a) = 60 · 12 = 720 N.", "600 N adalah berat orang saat lift diam atau bergerak dengan kecepatan tetap.", "480 N berlaku jika lift dipercepat ke bawah, N = m (g − a).", "120 N hanya m · a, tanpa memperhitungkan berat."] },

  // ---- Momentum dan impuls ----
  { topic: MOMENTUM, level: "Easy", prompt: "Momentum benda 3 kg yang bergerak dengan kecepatan 4 m/s adalah …", options: ["12 kg·m/s", "7 kg·m/s", "24 kg·m/s", "1.33 kg·m/s"], answer: 0,
    hint: "p = m · v.",
    why: ["Benar: p = 3 × 4 = 12 kg·m/s.", "7 menjumlahkan massa dan kecepatan.", "24 adalah energi kinetik dalam joule (½ · 3 · 4²), bukan momentum.", "1.33 membagi 4 dengan 3."] },
  { topic: MOMENTUM, level: "Easy", prompt: "Satuan impuls yang setara dengan satuan momentum adalah …", options: ["N·s", "N·m", "N/s", "J/s"], answer: 0,
    hint: "Impuls adalah gaya dikali waktu.",
    why: ["Benar: I = F · Δt dalam N·s, dan N·s = kg·m/s.", "N·m adalah satuan usaha atau momen gaya.", "N/s adalah laju perubahan gaya.", "J/s adalah watt, satuan daya."] },
  { topic: MOMENTUM, level: "Medium", prompt: "Bola 0.5 kg bergerak 10 m/s ke kanan, lalu dipukul sehingga bergerak 20 m/s ke kiri. Besar impuls yang diterima bola adalah …", options: ["15 N·s", "5 N·s", "10 N·s", "20 N·s"], answer: 0,
    hint: "Arah berlawanan: ambil satu arah sebagai positif, lalu hitung perubahan kecepatannya.",
    why: ["Benar: Δv = −20 − 10 = −30 m/s, sehingga |I| = 0.5 · 30 = 15 N·s.", "5 N·s mengurangkan kelajuan (20 − 10) tanpa memperhatikan arah yang berlawanan.", "10 N·s hanya memakai kecepatan awal.", "20 N·s memakai Δv = 40 m/s, padahal Δv = 20 + 10 = 30 m/s."] },
  { topic: MOMENTUM, level: "Medium", prompt: "Gaya rata-rata 200 N bekerja pada sebuah bola selama 0.05 s. Impuls yang diberikan adalah …", options: ["10 N·s", "4000 N·s", "100 N·s", "1 N·s"], answer: 0,
    hint: "I = F · Δt.",
    why: ["Benar: I = 200 × 0.05 = 10 N·s.", "4000 N·s membagi gaya dengan waktu (200 ÷ 0.05).", "100 N·s memakai waktu 0.5 s.", "1 N·s memakai waktu 0.005 s (salah geser koma)."] },
  { topic: MOMENTUM, level: "Hard", prompt: "Mobil A (1000 kg) bergerak 20 m/s menabrak dari belakang mobil B (1000 kg) yang bergerak 10 m/s searah, lalu keduanya menyatu. Kecepatan gabungan adalah …", options: ["15 m/s", "30 m/s", "10 m/s", "5 m/s"], answer: 0,
    hint: "Tumbukan tidak lenting sama sekali: jumlah momentum dibagi massa total.",
    why: ["Benar: v' = (1000 · 20 + 1000 · 10) / 2000 = 15 m/s.", "30 m/s menjumlahkan kecepatan tanpa membagi dengan massa total.", "10 m/s hanya kecepatan mobil B, seolah-olah tidak berubah.", "5 m/s memakai selisih kecepatan, padahal yang dijumlahkan adalah momentum."] },
  { topic: MOMENTUM, level: "Hard", prompt: "Mengapa airbag mengurangi cedera pengemudi saat tabrakan?", options: ["Memperpanjang waktu tumbukan sehingga gaya rata-rata pada tubuh lebih kecil", "Mengurangi perubahan momentum tubuh", "Menambah gaya yang bekerja pada tubuh", "Menambah massa tubuh pengemudi"], answer: 0,
    hint: "Perubahan momentum tubuh sama saja. Apa yang diubah airbag?",
    why: ["Benar: Δp tetap, I = F · Δt, sehingga Δt yang lebih besar membuat F lebih kecil.", "Perubahan momentum (dari bergerak menjadi berhenti) tidak berubah, yang diubah adalah waktunya.", "Gaya justru dikurangi oleh airbag.", "Massa tubuh pengemudi tidak berubah."] },

  // ---- Dinamika rotasi ----
  { topic: ROTASI, level: "Easy", prompt: "Momen gaya terbesar diperoleh jika gaya bekerja …", options: ["tegak lurus lengan dan jauh dari sumbu", "searah lengan dan dekat sumbu", "sejajar lengan dan jauh dari sumbu", "tepat pada sumbu rotasi"], answer: 0,
    hint: "τ = F · r · sin θ. Kapan sin θ dan r paling besar?",
    why: ["Benar: sin 90° = 1 dan r besar membuat τ maksimum.", "Gaya searah lengan (sin 0° = 0) tidak menghasilkan torsi.", "Gaya sejajar lengan juga tidak memutar, berapa pun jaraknya.", "Pada sumbu rotasi r = 0 sehingga torsi nol."] },
  { topic: ROTASI, level: "Medium", prompt: "Gaya 20 N bekerja tegak lurus pada pegangan kunci pas sepanjang 0.25 m. Momen gaya yang dihasilkan adalah …", options: ["5 N·m", "80 N·m", "20.25 N·m", "0.0125 N·m"], answer: 0,
    hint: "τ = F · r untuk gaya tegak lurus lengan.",
    why: ["Benar: τ = 20 × 0.25 = 5 N·m.", "80 N·m membagi gaya dengan lengan (20 ÷ 0.25).", "20.25 N·m menjumlahkan gaya dan lengan.", "0.0125 N·m membagi lengan dengan gaya."] },
  { topic: ROTASI, level: "Medium", prompt: "Dua partikel masing-masing 2 kg dipasang pada ujung batang ringan sepanjang 2 m dan diputar pada pusat batang. Momen inersia sistem adalah …", options: ["4 kg·m²", "8 kg·m²", "2 kg·m²", "16 kg·m²"], answer: 0,
    hint: "Jarak tiap partikel ke sumbu adalah setengah panjang batang.",
    why: ["Benar: r = 1 m, I = 2 · 1² + 2 · 1² = 4 kg·m².", "8 kg·m² memakai r = 2 m untuk satu partikel; panjang batang bukan jari-jari.", "2 kg·m² hanya menghitung satu partikel.", "16 kg·m² memakai r = 2 m untuk kedua partikel."] },
  { topic: ROTASI, level: "Hard", prompt: "Cakram pejal bermassa 4 kg dan jari-jari 0.5 m diberi momen gaya 2 N·m. Percepatan sudutnya adalah …", options: ["4 rad/s²", "1 rad/s²", "8 rad/s²", "0.25 rad/s²"], answer: 0,
    hint: "I cakram pejal = ½MR², lalu α = τ / I.",
    why: ["Benar: I = ½ · 4 · 0.5² = 0.5 kg·m², sehingga α = 2 / 0.5 = 4 rad/s².", "1 rad/s² memakai I = MR² = 1 (rumus cincin), bukan cakram pejal.", "8 rad/s² muncul jika I dihitung 0.25, misalnya menghilangkan massa dari rumus.", "0.25 rad/s² membalik rumus menjadi I / τ."] },
  { topic: ROTASI, level: "Hard", prompt: "Anak 30 kg duduk 2 m di kiri titik tumpu jungkat-jungkit. Agar seimbang, anak 40 kg harus duduk …", options: ["1.5 m di kanan titik tumpu", "2.67 m di kanan titik tumpu", "1.5 m di kiri titik tumpu", "2 m di kanan titik tumpu"], answer: 0,
    hint: "Syarat seimbang: torsi kiri sama dengan torsi kanan.",
    why: ["Benar: 30 · 2 = 40 · d, sehingga d = 1.5 m di sisi kanan.", "2.67 m membalik perbandingan massa (40 · 2 / 30).", "Di sisi kiri kedua anak memutar ke arah yang sama, tidak mungkin seimbang.", "2 m hanya benar jika massa kedua anak sama."] },
];

export const dinamika = { topics, questions };