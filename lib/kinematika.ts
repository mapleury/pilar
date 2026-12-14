import type { Question, Topic } from "../data";

/**
 * Fisika, element Kinematika (TKA SMA/SMK): gerak lurus, gerak parabola, gerak melingkar beraturan.
 * Ruang lingkup mengikuti Perka BSKAP 045/H/AN/2025: gerak parabola dibatasi pada referensi bidang horizontal,
 * gerak melingkar dibatasi pada gerak melingkar beraturan. g = 10 m/s². Indeks topik di bawah relatif terhadap subjek Fisika;
 * bab Fisika berikutnya harus melanjutkan dari indeks 3 dan seterusnya.
 */
export const GERAK_LURUS = 0;
export const GERAK_PARABOLA = 1;
export const GERAK_MELINGKAR = 2;

const topics: Topic[] = [
  {
    title: "Gerak Lurus (GLB dan GLBB)",
    summary: "Posisi, kecepatan, dan percepatan pada lintasan lurus, termasuk jatuh bebas.",
    explain: [
      "Jarak adalah panjang seluruh lintasan yang ditempuh dan tidak punya arah (skalar). Perpindahan adalah selisih posisi akhir dan posisi awal beserta arahnya (vektor). Karena itu laju (jarak ÷ waktu) berbeda dengan kecepatan (perpindahan ÷ waktu), dan perpindahan bisa lebih kecil daripada jarak.",
      "Gerak lurus beraturan (GLB) adalah gerak pada lintasan lurus dengan kecepatan tetap, sehingga percepatannya nol. Jarak yang ditempuh sebanding dengan waktu. Pada grafik v–t berbentuk garis mendatar, pada grafik s–t berbentuk garis lurus miring.",
      "Gerak lurus berubah beraturan (GLBB) memiliki percepatan tetap, sehingga kecepatan berubah secara teratur. Percepatan searah kecepatan membuat benda makin cepat, percepatan berlawanan arah (perlambatan) membuatnya makin pelan. Pada grafik v–t, gradien garis adalah percepatan dan luas di bawah garis adalah perpindahan.",
      "Jatuh bebas dan gerak vertikal adalah GLBB dengan percepatan gravitasi g ≈ 10 m/s² yang arahnya ke bawah. Pada jatuh bebas benda dilepas tanpa kecepatan awal, dan hambatan udara diabaikan.",
    ],
    formulas: ["Kecepatan rata-rata = perpindahan / waktu,  laju rata-rata = jarak / waktu", "GLB: s = v · t", "GLBB: v = v₀ + a · t", "GLBB: s = v₀ · t + ½ · a · t²", "GLBB: v² = v₀² + 2 · a · s", "Jatuh bebas: v = g · t,  h = ½ · g · t²  (g = 10 m/s²)"],
    instructions: "Atur kecepatan awal v₀ dan percepatan a, lalu geser waktu t atau tekan Putar. Saat a = 0 geraknya GLB. Saat a berlawanan arah dengan v₀, mobil melambat, berhenti, lalu berbalik.",
    example: {
      problem: "Sebuah mobil bergerak dengan kecepatan awal 10 m/s dan percepatan 2 m/s². Tentukan kecepatan dan jarak tempuh setelah 5 sekon.",
      steps: ["Kecepatan: v = v₀ + a · t = 10 + 2 · 5 = 20 m/s.", "Jarak: s = v₀ · t + ½ · a · t² = 10 · 5 + ½ · 2 · 25 = 50 + 25 = 75 m.", "Cek dengan v² = v₀² + 2 · a · s: 400 = 100 + 2 · 2 · 75 = 400. Hasilnya cocok."],
    },
  },
  {
    title: "Gerak Parabola",
    summary: "Gabungan gerak mendatar beraturan dan gerak vertikal dengan percepatan gravitasi.",
    explain: [
      "Gerak parabola adalah gabungan dua gerak yang saling bebas: gerak lurus beraturan pada arah mendatar dan gerak vertikal dengan percepatan gravitasi g pada arah tegak. Hambatan udara diabaikan.",
      "Kecepatan awal v₀ pada sudut θ terhadap mendatar diuraikan menjadi v₀ₓ = v₀ cos θ dan v₀ᵧ = v₀ sin θ. Di titik tertinggi kecepatan tegak sama dengan nol, tetapi kecepatan mendatar tetap.",
      "Untuk v₀ tertentu, jangkauan terjauh dicapai pada sudut 45°. Dua sudut yang berjumlah 90°, misalnya 30° dan 60°, menghasilkan jangkauan yang sama, tetapi sudut yang lebih besar membuat bola lebih tinggi dan lebih lama di udara.",
    ],
    formulas: ["vₓ = v₀ cos θ  (tetap)", "vᵧ = v₀ sin θ − g · t", "Waktu di udara: t = 2 · v₀ sin θ / g", "Tinggi maksimum: h = v₀² sin²θ / (2g)", "Jangkauan: R = v₀² sin 2θ / g", "g = 10 m/s²"],
    instructions: "Geser kecepatan awal dan sudut tembak, lalu geser waktu atau tekan Putar. Garis oranye putus-putus adalah lintasan pada sudut pelengkap (90° − θ). Coba 30°, 45°, dan 60°.",
    example: {
      problem: "Bola ditendang dengan kecepatan 20 m/s pada sudut 30°. Tentukan waktu di udara, tinggi maksimum, dan jangkauan (g = 10 m/s²).",
      steps: ["Komponen tegak: v₀ᵧ = 20 sin 30° = 10 m/s.", "Waktu di udara: t = 2 · 10 / 10 = 2 s.", "Tinggi maksimum: h = 10² / (2 · 10) = 5 m.", "Jangkauan: R = v₀ₓ · t = 20 cos 30° · 2 = 20 · (√3/2) · 2 ≈ 34.6 m."],
    },
  },
  {
    title: "Gerak Melingkar Beraturan",
    summary: "Periode, frekuensi, kecepatan sudut, dan percepatan sentripetal pada lintasan lingkaran.",
    explain: [
      "Gerak melingkar beraturan (GMB) adalah gerak pada lintasan berbentuk lingkaran dengan laju tetap. Walaupun lajunya tetap, arah kecepatan terus berubah karena selalu menyinggung lingkaran. Kecepatan yang berubah arah berarti benda memiliki percepatan.",
      "Periode T adalah waktu untuk satu putaran, dan frekuensi f adalah banyak putaran tiap sekon, sehingga f = 1/T. Kecepatan sudut ω = 2π/T menyatakan sudut yang disapu tiap sekon (rad/s), dan laju linear di tepi lingkaran adalah v = ω · R.",
      "Percepatan sentripetal selalu menuju pusat lingkaran dan tegak lurus kecepatan, sehingga hanya mengubah arah, bukan laju. Gaya sentripetal adalah resultan gaya yang menuju pusat (misalnya tegangan tali atau gaya gesek), bukan gaya baru. Dua roda sepusat punya ω yang sama, sedangkan dua roda yang dihubungkan sabuk atau bersinggungan punya laju tepi v yang sama.",
    ],
    formulas: ["T = t / n,   f = n / t = 1 / T", "ω = 2π / T = 2π · f   (rad/s)", "v = ω · R = 2πR / T", "aₛ = v² / R = ω² · R   (menuju pusat)", "Fₛ = m · aₛ = m · v² / R", "Roda sepusat: ω sama.  Roda bersinggungan atau sabuk: v sama."],
    instructions: "Atur jari-jari R dan periode T, lalu geser waktu atau tekan Putar. Panah oranye adalah kecepatan (menyinggung lingkaran), panah hijau adalah percepatan sentripetal (menuju pusat). Arah kecepatan terus berubah walaupun lajunya tetap.",
    example: {
      problem: "Sebuah roda berjari-jari 0.5 m berputar 120 putaran tiap menit. Tentukan periode, kecepatan sudut, laju linear tepi roda, dan percepatan sentripetalnya.",
      steps: ["Frekuensi f = 120 / 60 = 2 Hz, sehingga periode T = 1 / f = 0.5 s.", "Kecepatan sudut ω = 2π · f = 4π ≈ 12.57 rad/s.", "Laju linear v = ω · R = 4π · 0.5 = 2π ≈ 6.28 m/s.", "Percepatan sentripetal aₛ = ω² · R = (4π)² · 0.5 = 8π² ≈ 78.96 m/s², menuju pusat."],
    },
  },
];

const questions: Question[] = [
  // ---- Gerak lurus ----
  { topic: GERAK_LURUS, level: "Easy", prompt: "Sebuah sepeda bergerak lurus dengan kecepatan tetap 6 m/s. Jarak yang ditempuh dalam 10 sekon adalah …", options: ["0.6 m", "16 m", "60 m", "600 m"], answer: 2,
    hint: "Pada kecepatan tetap, jarak = kecepatan × waktu.",
    why: ["0.6 m berasal dari membagi 6 dengan 10, padahal jarak adalah kecepatan dikali waktu.", "16 m menjumlahkan 6 dan 10.", "Benar: s = v · t = 6 × 10 = 60 m.", "600 m kelebihan satu angka nol."] },
  { topic: GERAK_LURUS, level: "Easy", prompt: "Seorang anak berjalan 8 m ke timur lalu 3 m ke barat. Jarak yang ditempuh dan perpindahannya adalah …", options: ["11 m dan 5 m ke timur", "5 m dan 11 m ke timur", "11 m dan 11 m ke timur", "5 m dan 5 m ke timur"], answer: 0,
    hint: "Jarak menjumlahkan seluruh lintasan. Perpindahan hanya melihat posisi awal dan akhir, lengkap dengan arahnya.",
    why: ["Benar: jarak = 8 + 3 = 11 m, perpindahan = 8 − 3 = 5 m ke timur karena arah berlawanan saling mengurangi.", "Nilainya tertukar: jarak adalah jumlah lintasan, perpindahan adalah selisih posisi.", "Perpindahan tidak menjumlahkan lintasan, sebab 3 m ke barat mengurangi 8 m ke timur.", "Jarak tidak boleh dikurangi, semua lintasan yang dilalui dihitung."] },
  { topic: GERAK_LURUS, level: "Easy", prompt: "Pada grafik kecepatan terhadap waktu (v–t), gerak dengan percepatan tetap yang tidak nol digambarkan sebagai …", options: ["garis lurus mendatar", "garis lurus miring", "parabola", "lingkaran"], answer: 1,
    hint: "Kecepatan berubah dengan laju yang sama setiap sekon.",
    why: ["Garis mendatar berarti kecepatan tetap, yaitu GLB.", "Benar: kecepatan berubah secara teratur, sehingga grafik v–t berupa garis lurus miring. Gradiennya adalah percepatan.", "Parabola adalah bentuk grafik s–t pada GLBB, bukan grafik v–t.", "Lingkaran tidak bisa menjadi grafik gerak lurus terhadap waktu."] },
  { topic: GERAK_LURUS, level: "Medium", prompt: "Mobil bergerak dari diam dengan percepatan tetap 3 m/s². Kecepatan mobil setelah 4 sekon adalah …", options: ["7 m/s", "12 m/s", "24 m/s", "0.75 m/s"], answer: 1,
    hint: "Gunakan v = v₀ + a · t dengan v₀ = 0.",
    why: ["7 m/s menjumlahkan 3 dan 4.", "Benar: v = 0 + 3 × 4 = 12 m/s.", "24 adalah jarak tempuh (s = ½ · 3 · 4² = 24 m), bukan kecepatan.", "0.75 m/s membagi 3 dengan 4, padahal v = a × t."] },
  { topic: GERAK_LURUS, level: "Medium", prompt: "Sebuah motor melaju 20 m/s lalu direm dengan perlambatan tetap 5 m/s². Jarak yang ditempuh hingga berhenti adalah …", options: ["20 m", "40 m", "80 m", "100 m"], answer: 1,
    hint: "Pakai v² = v₀² + 2 · a · s dengan v = 0 dan a = −5.",
    why: ["20 m berarti kamu membagi 400 dengan 20, bukan dengan 2a = 10.", "Benar: 0 = 20² − 2 · 5 · s, sehingga s = 400 / 10 = 40 m.", "80 m mengabaikan perlambatan: motor berhenti dalam 4 s, tetapi 20 × 4 hanya benar jika kecepatannya tidak berkurang.", "100 m berasal dari 20 × 5, mengalikan kecepatan dengan perlambatan."] },
  { topic: GERAK_LURUS, level: "Medium", prompt: "Grafik v–t sebuah benda berupa garis lurus dari (0 s, 4 m/s) ke (4 s, 12 m/s). Perpindahan benda selama 4 sekon adalah …", options: ["16 m", "32 m", "48 m", "8 m"], answer: 1,
    hint: "Perpindahan sama dengan luas di bawah grafik v–t, yang berbentuk trapesium.",
    why: ["16 m hanya menjumlahkan kecepatan awal dan akhir (4 + 12) tanpa dikali waktu dan dibagi dua.", "Benar: luas trapesium = ½ (4 + 12) × 4 = 32 m.", "48 m memakai kecepatan akhir saja, 12 × 4, seolah-olah kecepatan tetap 12 m/s.", "8 m adalah perubahan kecepatan (12 − 4), bukan perpindahan."] },
  { topic: GERAK_LURUS, level: "Hard", prompt: "Benda dijatuhkan tanpa kecepatan awal dari ketinggian 45 m (g = 10 m/s², hambatan udara diabaikan). Waktu hingga menyentuh tanah dan kecepatan saat tiba adalah …", options: ["3 s dan 30 m/s", "4.5 s dan 45 m/s", "3 s dan 15 m/s", "9 s dan 90 m/s"], answer: 0,
    hint: "Cari t dari h = ½ · g · t², lalu hitung v = g · t.",
    why: ["Benar: 45 = ½ · 10 · t² sehingga t = 3 s, dan v = g · t = 30 m/s.", "4.5 s dan 45 m/s hanya menyamakan angka ketinggian dengan waktu dan kecepatan.", "Waktunya benar, tetapi 15 m/s keliru: v = g · t = 10 × 3 = 30 m/s.", "9 s berasal dari 45 ÷ 5 tanpa akar: t² = 9, jadi t = 3 s."] },

  // ---- Gerak parabola ----
  { topic: GERAK_PARABOLA, level: "Easy", prompt: "Pada gerak parabola tanpa hambatan udara, komponen kecepatan yang tetap sepanjang lintasan adalah …", options: ["kecepatan mendatar", "kecepatan tegak", "besar kecepatan total", "arah kecepatan"], answer: 0,
    hint: "Gaya apa yang bekerja pada arah mendatar?",
    why: ["Benar: tidak ada gaya mendatar, sehingga vₓ = v₀ cos θ tetap.", "Kecepatan tegak berubah karena gravitasi: vᵧ = v₀ sin θ − g · t.", "Besar kecepatan total berubah, paling kecil di titik tertinggi.", "Arah kecepatan terus berubah mengikuti lintasan yang melengkung."] },
  { topic: GERAK_PARABOLA, level: "Easy", prompt: "Di titik tertinggi lintasan parabola …", options: ["kecepatan benda nol", "kecepatan tegak nol, kecepatan mendatar tidak nol", "percepatan benda nol", "kecepatan mendatar nol"], answer: 1,
    hint: "Di puncak benda berhenti naik dan belum mulai turun, tetapi ia masih bergerak ke samping.",
    why: ["Benda masih bergerak mendatar, jadi kecepatan totalnya tidak nol.", "Benar: vᵧ = 0 di puncak, sedangkan vₓ = v₀ cos θ tetap.", "Gravitasi tetap bekerja di sepanjang lintasan, percepatannya tetap g.", "Kecepatan mendatar tidak berubah dan tetap bernilai v₀ cos θ."] },
  { topic: GERAK_PARABOLA, level: "Medium", prompt: "Bola ditembakkan dengan kecepatan 20 m/s pada sudut 30° dan mendarat pada ketinggian awalnya. Waktu bola di udara adalah … (g = 10 m/s²)", options: ["1 s", "2 s", "4 s", "2√3 s"], answer: 1,
    hint: "Waktu di udara ditentukan oleh komponen tegak v₀ sin θ.",
    why: ["1 s adalah waktu sampai titik tertinggi, setengah dari total.", "Benar: v₀ᵧ = 20 sin 30° = 10 m/s, sehingga t = 2 · 10 / 10 = 2 s.", "4 s muncul jika memakai v₀ = 20 tanpa sin θ: 2 · 20 / 10.", "2√3 s memakai komponen mendatar (cos 30°), padahal waktu ditentukan komponen tegak."] },
  { topic: GERAK_PARABOLA, level: "Medium", prompt: "Untuk kecepatan awal yang sama, jangkauan terjauh peluru dicapai pada sudut tembak …", options: ["30°", "45°", "60°", "90°"], answer: 1,
    hint: "Jangkauan sebanding dengan sin 2θ. Kapan sin 2θ paling besar?",
    why: ["30° menghasilkan jangkauan yang sama dengan 60°, tetapi bukan yang terjauh.", "Benar: R = v₀² sin 2θ / g, dan sin 2θ bernilai 1 saat θ = 45°.", "60° menghasilkan jangkauan yang sama dengan 30°, lebih pendek daripada 45°.", "90° berarti ditembak lurus ke atas, jangkauan mendatarnya nol."] },
  { topic: GERAK_PARABOLA, level: "Hard", prompt: "Peluru ditembakkan dengan kecepatan 40 m/s pada sudut 30° (g = 10 m/s²). Tinggi maksimum yang dicapai adalah …", options: ["10 m", "20 m", "40 m", "80 m"], answer: 1,
    hint: "Hitung dulu v₀ᵧ = v₀ sin θ, lalu h = v₀ᵧ² / (2g).",
    why: ["10 m muncul jika penyebutnya 4g, bukan 2g.", "Benar: v₀ᵧ = 40 sin 30° = 20 m/s, sehingga h = 20² / (2 · 10) = 20 m.", "40 m lupa faktor 2 pada penyebut: 400 / 10.", "80 m memakai v₀ = 40 penuh tanpa sin θ: 1600 / 20."] },
  { topic: GERAK_PARABOLA, level: "Hard", prompt: "Dua bola ditembakkan dengan kecepatan awal sama, masing-masing pada sudut 30° dan 60°. Pernyataan yang benar adalah …", options: ["Jangkauan keduanya sama, bola 60° mencapai titik lebih tinggi", "Jangkauan bola 60° dua kali jangkauan bola 30°", "Jangkauan bola 30° lebih jauh daripada bola 60°", "Waktu di udara keduanya sama"], answer: 0,
    hint: "Bandingkan sin 2θ untuk kedua sudut, lalu bandingkan v₀ sin θ.",
    why: ["Benar: sin 60° = sin 120°, sehingga jangkauannya sama. Bola 60° punya v₀ sin θ lebih besar, jadi lebih tinggi dan lebih lama di udara.", "Jangkauannya sama, bukan dua kali lipat.", "Tidak ada yang lebih jauh karena sin 60° = sin 120°.", "Waktu di udara berbeda: bola 60° memiliki komponen tegak lebih besar sehingga lebih lama."] },

  // ---- Gerak melingkar beraturan ----
  { topic: GERAK_MELINGKAR, level: "Easy", prompt: "Pada gerak melingkar beraturan, besaran yang selalu tetap adalah …", options: ["laju linear", "kecepatan (vektor)", "percepatan (vektor)", "gaya sentripetal (vektor)"], answer: 0,
    hint: "Ingat beda laju (hanya besar) dan kecepatan (besar dan arah).",
    why: ["Benar: benda menempuh busur yang sama tiap selang waktu yang sama, jadi lajunya tetap.", "Kecepatan adalah vektor, arahnya terus berubah karena selalu menyinggung lingkaran.", "Besar percepatan tetap, tetapi arahnya terus menuju pusat sehingga vektornya berubah.", "Besar gaya sentripetal tetap, tetapi arahnya terus berubah mengikuti posisi benda."] },
  { topic: GERAK_MELINGKAR, level: "Easy", prompt: "Percepatan sentripetal pada gerak melingkar beraturan berarah …", options: ["menyinggung lintasan, searah kecepatan", "menjauhi pusat lingkaran", "menuju pusat lingkaran", "berlawanan dengan kecepatan"], answer: 2,
    hint: "Percepatan ini hanya mengubah arah kecepatan, bukan besarnya.",
    why: ["Percepatan searah kecepatan akan menambah laju, padahal lajunya tetap.", "Arah menjauhi pusat adalah arah yang dirasakan sebagai \"gaya sentrifugal\", bukan arah percepatan benda.", "Benar: percepatan tegak lurus kecepatan dan selalu menuju pusat lingkaran.", "Percepatan berlawanan kecepatan akan memperlambat benda."] },
  { topic: GERAK_MELINGKAR, level: "Medium", prompt: "Sebuah benda berputar 30 kali dalam 1 menit. Periode dan frekuensinya adalah …", options: ["T = 2 s, f = 0.5 Hz", "T = 0.5 s, f = 2 Hz", "T = 30 s, f = 1/30 Hz", "T = 2 s, f = 30 Hz"], answer: 0,
    hint: "Frekuensi = banyak putaran ÷ waktu (dalam sekon). Periode adalah kebalikannya.",
    why: ["Benar: f = 30 / 60 = 0.5 Hz, sehingga T = 1 / f = 2 s.", "Periode dan frekuensinya tertukar.", "Memakai 30 sebagai periode, padahal 30 adalah jumlah putaran dalam 60 s.", "Periodenya benar, tetapi frekuensi 30 Hz belum dibagi waktu 60 s."] },
  { topic: GERAK_MELINGKAR, level: "Medium", prompt: "Benda bergerak melingkar beraturan dengan jari-jari 2 m dan periode 4 s. Laju linearnya adalah …", options: ["π m/s", "2π m/s", "π/2 m/s", "8π m/s"], answer: 0,
    hint: "Satu putaran menempuh keliling 2πR dalam waktu T.",
    why: ["Benar: v = 2πR / T = 2π · 2 / 4 = π m/s.", "2π m/s muncul jika periode dianggap 2 s.", "π/2 adalah kecepatan sudut ω = 2π / 4 dalam rad/s, bukan laju linear.", "8π m/s muncul dari mengalikan 2π dengan T, bukan membagi."] },
  { topic: GERAK_MELINGKAR, level: "Medium", prompt: "Benda bermassa 2 kg bergerak melingkar beraturan dengan jari-jari 0.5 m dan laju 3 m/s. Gaya sentripetalnya adalah …", options: ["9 N", "18 N", "36 N", "12 N"], answer: 2,
    hint: "Fₛ = m · v² / R.",
    why: ["9 N hanya v², tanpa massa dan jari-jari.", "18 N adalah m · v², belum dibagi jari-jari 0.5.", "Benar: Fₛ = 2 · 3² / 0.5 = 36 N.", "12 N adalah m · v / R, lupa mengkuadratkan v."] },
  { topic: GERAK_MELINGKAR, level: "Hard", prompt: "Roda A (jari-jari 10 cm) dan roda B (jari-jari 20 cm) dihubungkan sabuk. Jika roda A berputar dengan ω = 40 rad/s, kecepatan sudut roda B adalah …", options: ["20 rad/s", "40 rad/s", "80 rad/s", "10 rad/s"], answer: 0,
    hint: "Pada roda yang dihubungkan sabuk, laju di tepi kedua roda sama.",
    why: ["Benar: ω_A · R_A = ω_B · R_B, sehingga ω_B = 40 · 10 / 20 = 20 rad/s.", "ω yang sama hanya berlaku untuk roda sepusat, bukan roda yang dihubungkan sabuk.", "80 rad/s membalik perbandingan jari-jari.", "10 rad/s mengalikan dengan 1/2 dua kali, bukan sekali."] },
  { topic: GERAK_MELINGKAR, level: "Hard", prompt: "Pada gerak melingkar beraturan dengan jari-jari tetap, periode diperkecil menjadi setengahnya. Percepatan sentripetalnya menjadi …", options: ["2 kali semula", "4 kali semula", "1/2 kali semula", "1/4 kali semula"], answer: 1,
    hint: "aₛ = 4π²R / T². Periode muncul dalam bentuk kuadrat.",
    why: ["2 kali adalah perubahan laju linear dan kecepatan sudut, bukan percepatan sentripetal.", "Benar: aₛ sebanding dengan 1/T². Periode setengah semula membuat aₛ menjadi 4 kali.", "Gerak menjadi lebih cepat, jadi percepatan sentripetal bertambah, bukan berkurang.", "Arah perubahannya terbalik: periode lebih kecil membuat percepatan lebih besar."] },
];

export const kinematika = { topics, questions };