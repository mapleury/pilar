import type { Level, Question, Topic } from "../data";

const t = (title: string, summary: string, explain: string[], formulas: string[], instructions: string, problem: string, steps: string[]): Topic =>
  ({ title, summary, explain, formulas, instructions, example: { problem, steps } });
/** The correct option is written first; QuestionCard shuffles the display order. */
const q = (topic: number, level: Level, prompt: string, options: string[], hint: string, why: string[]): Question =>
  ({ topic, level, prompt, options, answer: 0, hint, why: [`Benar: ${why[0]}`, ...why.slice(1)] });

const topics: Topic[] = [
  t("Struktur Atom", "Proton, neutron, elektron, dan konfigurasinya.",
    ["Inti atom berisi proton dan neutron, sedangkan elektron bergerak di sekitarnya. Nomor atom (Z) adalah jumlah proton dan menentukan jenis unsur.", "Pada model kulit, kulit K, L, M menampung paling banyak 2, 8, 18 elektron. Elektron terluar (valensi) menentukan sifat kimia."],
    ["A = Z + n", "Atom netral: e = p = Z", "Kapasitas kulit = 2n²"], "Geser nomor atom dan lihat kulit terisi.",
    "Tentukan konfigurasi elektron Na (Z = 11).", ["Atom netral punya 11 elektron.", "Isi berurutan: 2, 8, 1.", "Elektron valensi 1: golongan IA, periode 3."]),
  t("Ikatan Kimia", "Ikatan ion, kovalen, dan logam.",
    ["Ikatan ion terbentuk dari serah terima elektron, umumnya antara logam dan nonlogam. Ikatan kovalen terbentuk dari pemakaian bersama elektron antar nonlogam.", "Pada ikatan logam, elektron valensi bergerak bebas di antara kation sehingga logam menghantarkan listrik."],
    ["Ion: logam + nonlogam", "Kovalen: nonlogam + nonlogam", "Aturan oktet: 8 elektron valensi"], "Pilih senyawa dan bandingkan posisi elektron ikatannya.",
    "Jelaskan ikatan pada MgO.", ["Mg (2,8,2) melepas 2 elektron menjadi Mg²⁺.", "O (2,6) menerima 2 elektron menjadi O²⁻.", "Kedua ion tarik-menarik: ikatan ion."]),
  t("Stoikiometri", "Mol, massa molar, dan perbandingan koefisien.",
    ["Satu mol berisi 6,02 × 10²³ partikel. Massa satu mol zat dalam gram sama dengan massa molar (Mr).", "Koefisien reaksi setara menyatakan perbandingan mol. Pereaksi yang habis lebih dulu (pembatas) menentukan hasil."],
    ["n = massa / Mr", "N = n × 6,02 × 10²³", "V gas (STP) = n × 22,4 L"], "Geser mol H₂ dan O₂, lalu cari pereaksi pembatas pada 2H₂ + O₂ → 2H₂O.",
    "Berapa gram air dari 4 g H₂ dengan O₂ berlebih? (H=1, O=16)", ["n H₂ = 4/2 = 2 mol.", "Koefisien H₂ : H₂O = 2 : 2, jadi 2 mol air.", "Massa = 2 × 18 = 36 g."]),
  t("Larutan", "Konsentrasi dan pengenceran.",
    ["Larutan adalah campuran homogen zat terlarut dan pelarut. Molaritas menyatakan mol terlarut per liter larutan.", "Saat diencerkan, jumlah mol terlarut tetap; volume bertambah sehingga konsentrasi turun."],
    ["M = n / V", "M₁V₁ = M₂V₂", "% massa = massa terlarut / massa larutan × 100%"], "Ubah mol dan volume, amati kepekatan larutan.",
    "100 mL HCl 2 M diencerkan menjadi 500 mL. Berapa molaritasnya?", ["M₁V₁ = M₂V₂.", "2 × 100 = M₂ × 500.", "M₂ = 0,4 M."]),
  t("Asam Basa dan pH", "Sifat asam-basa dan perhitungan pH.",
    ["Menurut Arrhenius, asam menghasilkan H⁺ dan basa menghasilkan OH⁻ dalam air.", "Pada 25 °C, pH 7 netral, di bawah 7 asam, di atas 7 basa. Turun satu satuan pH berarti [H⁺] sepuluh kali lipat."],
    ["pH = −log[H⁺]", "pOH = −log[OH⁻]", "pH + pOH = 14 (25 °C)"], "Geser pH dan bandingkan [H⁺] dengan [OH⁻].",
    "Tentukan pH NaOH 0,01 M.", ["NaOH basa kuat: [OH⁻] = 10⁻² M.", "pOH = 2.", "pH = 14 − 2 = 12."]),
  t("Koloid", "Campuran di antara larutan dan suspensi.",
    ["Partikel koloid berukuran sekitar 1–1000 nm. Koloid tampak seragam tetapi menghamburkan cahaya (efek Tyndall).", "Contohnya susu (emulsi), asap (aerosol padat), dan agar-agar (gel). Gerak acak partikelnya disebut gerak Brown."],
    ["Larutan: < 1 nm", "Koloid: 1–1000 nm", "Suspensi: > 1000 nm"], "Pilih jenis campuran dan lihat apakah berkas cahaya terlihat.",
    "Mengapa sorot lampu terlihat di udara berkabut?", ["Kabut adalah koloid (aerosol cair).", "Butir air menghamburkan cahaya.", "Peristiwa ini disebut efek Tyndall."]),
  t("Energetika", "Perubahan entalpi reaksi.",
    ["Reaksi eksoterm melepas kalor (ΔH negatif), reaksi endoterm menyerap kalor (ΔH positif).", "Hukum Hess: ΔH total hanya bergantung pada keadaan awal dan akhir, bukan jalannya reaksi."],
    ["ΔH = H produk − H pereaksi", "q = m · c · ΔT", "ΔH = Σ ΔHf produk − Σ ΔHf pereaksi"], "Geser entalpi pereaksi dan produk, lihat tanda ΔH.",
    "A → B ΔH = +50 kJ dan B → C ΔH = −80 kJ. Berapa ΔH A → C?", ["Jumlahkan kedua reaksi.", "ΔH = 50 + (−80).", "ΔH = −30 kJ, eksoterm."]),
  t("Laju Reaksi", "Faktor laju dan orde reaksi.",
    ["Reaksi terjadi jika partikel bertumbukan dengan energi cukup dan arah yang tepat. Konsentrasi, suhu, luas permukaan, dan katalis memengaruhi laju.", "Katalis menurunkan energi aktivasi tanpa habis bereaksi. Orde reaksi ditentukan lewat percobaan."],
    ["v = k[A]^x[B]^y", "Orde total = x + y"], "Ubah [A] dan orde, lalu bandingkan lajunya.",
    "Jika [A] digandakan, laju menjadi 4 kali. Berapa orde terhadap A?", ["2^x = 4.", "x = 2.", "Reaksi orde dua terhadap A."]),
  t("Kimia Organik", "Hidrokarbon dan gugus fungsi.",
    ["Karbon membentuk empat ikatan kovalen sehingga dapat membuat rantai. Alkana berikatan tunggal, alkena punya ikatan rangkap dua, alkuna rangkap tiga.", "Gugus fungsi menentukan sifat senyawa, misalnya −OH (alkohol), −COOH (asam karboksilat), dan −CHO (aldehida)."],
    ["Alkana: CₙH₂ₙ₊₂", "Alkena: CₙH₂ₙ", "Alkuna: CₙH₂ₙ₋₂"], "Geser jumlah C dan ganti golongan untuk melihat rumusnya.",
    "Tuliskan rumus alkena dengan 4 atom C.", ["Rumus umum CₙH₂ₙ.", "n = 4.", "C₄H₈ (butena)."]),
];

const questions: Question[] = [
  q(0, "Easy", "Atom dengan 17 proton dan 18 neutron memiliki nomor massa …", ["35", "17", "18", "1"], "A = p + n.", ["17 + 18 = 35.", "Itu nomor atom.", "Itu jumlah neutron.", "Itu selisihnya."]),
  q(0, "Medium", "Konfigurasi elektron K (Z = 19) adalah …", ["2, 8, 8, 1", "2, 8, 9", "2, 8, 7, 2", "2, 8, 1"], "Kulit terluar paling banyak 8.", ["elektron ke-19 masuk kulit keempat.", "Elektron ke-19 tidak masuk kulit M lebih dulu.", "Urutan pengisian keliru.", "Hanya 11 elektron."]),
  q(0, "Medium", "Isotop adalah atom-atom dengan …", ["proton sama, neutron berbeda", "neutron sama, proton berbeda", "nomor massa sama, proton berbeda", "elektron valensi berbeda"], "Unsurnya sama.", ["unsur sama dengan massa berbeda.", "Itu isoton.", "Itu isobar.", "Isotop bersifat kimia mirip."]),
  q(1, "Easy", "Senyawa yang berikatan ion adalah …", ["NaCl", "H₂O", "CH₄", "O₂"], "Cari logam dengan nonlogam.", ["Na logam, Cl nonlogam.", "Kovalen.", "Kovalen.", "Kovalen."]),
  q(1, "Easy", "Jumlah pasangan elektron ikatan pada N₂ adalah …", ["3", "1", "2", "5"], "N butuh 3 elektron lagi.", ["N≡N rangkap tiga.", "Itu ikatan tunggal.", "Itu rangkap dua.", "Itu elektron valensi N."]),
  q(1, "Medium", "Logam menghantarkan listrik karena …", ["elektron valensinya bebas bergerak", "kationnya berpindah", "punya ikatan kovalen", "intinya bermuatan negatif"], "Pikirkan lautan elektron.", ["elektron terdelokalisasi membawa muatan.", "Kation tetap di kisi.", "Ikatannya logam.", "Inti bermuatan positif."]),
  q(2, "Easy", "Jumlah mol dalam 36 g air (Mr = 18) adalah …", ["2", "0,5", "18", "648"], "n = massa / Mr.", ["36 / 18 = 2.", "Pembagian terbalik.", "Itu Mr.", "Itu hasil kali."]),
  q(2, "Medium", "Pada N₂ + 3H₂ → 2NH₃, 6 mol H₂ menghasilkan NH₃ sebanyak … (N₂ berlebih)", ["4 mol", "2 mol", "6 mol", "9 mol"], "H₂ : NH₃ = 3 : 2.", ["6 × 2/3 = 4.", "Itu koefisien saja.", "Perbandingannya bukan 1 : 1.", "Perbandingan terbalik."]),
  q(2, "Hard", "Pada 2H₂ + O₂ → 2H₂O, 3 mol H₂ dan 2 mol O₂ bereaksi. Pereaksi pembatasnya …", ["H₂", "O₂", "H₂O", "tidak ada"], "Bagi mol dengan koefisien.", ["3/2 lebih kecil daripada 2/1.", "O₂ bersisa 0,5 mol.", "Itu produk.", "Perbandingan tidak pas."]),
  q(3, "Easy", "0,5 mol gula dalam 250 mL larutan memiliki molaritas …", ["2 M", "0,5 M", "0,125 M", "125 M"], "Volume dalam liter.", ["0,5 / 0,25 = 2.", "Itu molnya.", "Itu hasil kali.", "Satuan volume keliru."]),
  q(3, "Medium", "Volume air yang ditambahkan agar 100 mL larutan 1 M menjadi 0,2 M adalah …", ["400 mL", "500 mL", "200 mL", "20 mL"], "Cari volume akhir dulu.", ["V akhir 500 mL, dikurangi 100 mL.", "Itu volume akhir.", "Konsentrasinya menjadi 0,33 M.", "Konsentrasinya masih sekitar 0,83 M."]),
  q(3, "Easy", "10 g garam dilarutkan dalam 90 g air. Persen massa garam adalah …", ["10%", "11,1%", "9%", "90%"], "Penyebutnya massa larutan.", ["10 / 100 = 10%.", "Dibagi massa pelarut.", "Hitungan keliru.", "Itu persen air."]),
  q(4, "Easy", "pH larutan HCl 0,001 M adalah …", ["3", "11", "1", "0,001"], "pH = −log[H⁺].", ["[H⁺] = 10⁻³.", "Itu pH basa.", "Itu untuk 0,1 M.", "Itu konsentrasi."]),
  q(4, "Easy", "Larutan yang membirukan lakmus merah bersifat …", ["basa", "asam", "netral", "selalu garam"], "Biru untuk basa.", ["basa mengubah lakmus merah menjadi biru.", "Asam memerahkan lakmus.", "Netral tidak mengubah warna.", "Sifat garam bermacam-macam."]),
  q(4, "Hard", "Dibanding pH 5, larutan pH 3 memiliki [H⁺] …", ["100 kali lebih besar", "2 kali lebih besar", "100 kali lebih kecil", "sama"], "Skala logaritma.", ["10⁻³ / 10⁻⁵ = 100.", "pH bukan skala linear.", "pH lebih kecil berarti lebih asam.", "pH berbeda."]),
  q(5, "Easy", "Efek Tyndall adalah …", ["penghamburan cahaya oleh partikel koloid", "gerak acak partikel", "pengendapan partikel", "penyerapan ion"], "Berkaitan dengan cahaya.", ["berkas cahaya menjadi terlihat.", "Itu gerak Brown.", "Itu koagulasi atau sedimentasi.", "Itu adsorpsi."]),
  q(5, "Easy", "Susu tergolong koloid jenis …", ["emulsi", "aerosol", "busa", "sol padat"], "Lemak cair dalam air.", ["cair terdispersi dalam cair.", "Medium aerosol adalah gas.", "Busa berisi gas.", "Medium sol padat adalah padatan."]),
  q(5, "Medium", "Tawas pada penjernihan air berfungsi untuk …", ["menggumpalkan partikel koloid", "membunuh semua kuman", "memperkecil partikel", "melarutkan lumpur"], "Koagulasi.", ["gumpalan lebih mudah mengendap.", "Itu peran desinfektan.", "Partikel justru membesar.", "Lumpur dipisahkan, bukan dilarutkan."]),
  q(6, "Easy", "Reaksi dengan ΔH negatif bersifat …", ["eksoterm", "endoterm", "selalu lambat", "tanpa perubahan energi"], "Energi keluar.", ["sistem melepas kalor.", "Endoterm ΔH positif.", "ΔH tidak menentukan laju.", "ΔH tidak nol."]),
  q(6, "Medium", "Kalor untuk memanaskan 100 g air sebesar 10 °C (c = 4,2 J/g·°C) adalah …", ["4200 J", "420 J", "42 J", "1000 J"], "q = mcΔT.", ["100 × 4,2 × 10 = 4200.", "Kurang faktor 10.", "Kurang faktor 100.", "c belum dikalikan."]),
  q(6, "Medium", "Jika A → B memiliki ΔH = −40 kJ, maka B → A memiliki ΔH …", ["+40 kJ", "−40 kJ", "0 kJ", "−80 kJ"], "Reaksi dibalik.", ["tanda ΔH ikut dibalik.", "Tandanya harus berubah.", "Energinya tidak hilang.", "Tidak dijumlahkan."]),
  q(7, "Easy", "Katalis mempercepat reaksi dengan …", ["menurunkan energi aktivasi", "menaikkan ΔH", "menambah produk akhir", "menaikkan suhu"], "Jalur reaksi lain.", ["lebih banyak tumbukan berhasil.", "ΔH tidak berubah.", "Hasil akhir tidak bertambah.", "Suhu tidak diubah."]),
  q(7, "Medium", "Untuk v = k[A]², jika [A] menjadi 3 kali maka v menjadi … kali", ["9", "3", "6", "27"], "Pangkatkan.", ["3² = 9.", "Itu orde satu.", "Bukan dikali orde.", "Itu orde tiga."]),
  q(7, "Easy", "Serbuk besi berkarat lebih cepat daripada paku karena …", ["luas permukaannya lebih besar", "massanya lebih besar", "energi aktivasinya nol", "bukan besi murni"], "Bidang sentuh.", ["lebih banyak tumbukan di permukaan.", "Massa bukan penyebabnya.", "Energi aktivasi tetap ada.", "Keduanya besi."]),
  q(8, "Easy", "Rumus molekul propana adalah …", ["C₃H₈", "C₃H₆", "C₃H₄", "C₂H₆"], "CₙH₂ₙ₊₂.", ["n = 3.", "Itu propena.", "Itu propuna.", "Itu etana."]),
  q(8, "Easy", "Gugus fungsi alkohol adalah …", ["−OH", "−COOH", "−CHO", "−CO−"], "Lihat etanol.", ["gugus hidroksil.", "Asam karboksilat.", "Aldehida.", "Keton."]),
  q(8, "Medium", "Senyawa yang dapat mengalami reaksi adisi adalah …", ["C₂H₄", "CH₄", "C₂H₆", "C₃H₈"], "Perlu ikatan rangkap.", ["etena punya ikatan rangkap dua.", "Alkana jenuh.", "Alkana jenuh.", "Alkana jenuh."]),
];

export const kimia = { topics, questions };
