import type { Question, Topic } from "../data";

/** Statistics topics 3 and 4. TKA Matematika, element Data dan Peluang: penyajian data dan kombinasi. */
export const TABEL_FREKUENSI_TOPIC = 3;
export const KOMBINASI_TOPIC = 4;

const topics: Topic[] = [
  {
    title: "Tabel Frekuensi",
    summary: "Mengelompokkan data ke dalam kelas dan menyajikannya sebagai histogram, diagram lingkaran, atau diagram garis.",
    explain: [
      "Tabel frekuensi mengelompokkan data ke dalam kelas interval dan mencatat banyak data (frekuensi) pada tiap kelas. Histogram menggambar frekuensi itu sebagai batang yang bersisian.",
      "Kelas dengan frekuensi terbesar disebut kelas modus. Lebar kelas yang berbeda membuat bentuk histogram berubah, walaupun datanya sama.",
    ],
    formulas: ["Frekuensi: banyak data pada tiap kelas", "Total frekuensi = banyak data (n)", "Panjang kelas = batas atas − batas bawah + 1 (data bulat)", "Frekuensi relatif = f / n", "Sudut juring = f / n × 360°"],
    instructions: "Ganti jenis diagram dan lebar kelas, lalu bandingkan tampilannya. Total frekuensi selalu sama dengan banyak data.",
    example: { problem: "Dari 20 nilai, kelas 80–89 memuat 5 nilai. Berapa frekuensi relatifnya?", steps: ["Frekuensi relatif = f / n = 5 / 20.", "5 / 20 = 0,25 atau 25%."] },
  },
  {
    title: "Kombinasi",
    summary: "Banyak cara memilih r unsur dari n unsur tanpa memperhatikan urutan.",
    explain: [
      "Permutasi menghitung susunan yang memperhatikan urutan, sedangkan kombinasi menghitung pilihan yang tidak memperhatikan urutan. Memilih Ani lalu Budi sama saja dengan memilih Budi lalu Ani, sehingga dihitung satu kombinasi.",
      "Setiap kombinasi menghasilkan r! permutasi, sehingga C(n, r) = P(n, r) / r!. Nilai C(n, r) juga muncul sebagai bilangan pada segitiga Pascal.",
    ],
    formulas: ["n! = n × (n − 1) × … × 1", "P(n, r) = n! / (n − r)!", "C(n, r) = n! / (r! (n − r)!)", "C(n, r) = C(n, n − r)"],
    instructions: "Geser n dan r. Perhatikan C(n, r) pada batang oranye dan simetri batang di sekitar nilai tengah.",
    example: { problem: "Dari 5 siswa dipilih 2 orang sebagai pengurus. Berapa banyak cara memilihnya?", steps: ["Urutan tidak penting, jadi pakai kombinasi.", "C(5, 2) = 5! / (2! · 3!) = 120 / 12 = 10.", "Ada 10 cara."] },
  },
];

const questions: Question[] = [
  { topic: TABEL_FREKUENSI_TOPIC, level: "Medium", prompt: "Pada diagram lingkaran, 10 dari 40 siswa memilih basket. Berapa sudut juringnya?", options: ["25°", "45°", "90°", "100°"], answer: 2,
    hint: "Sudut juring = f / n × 360°.",
    why: ["25 adalah persentasenya, bukan sudut.", "45° setara dengan 5 siswa.", "Benar: 10/40 × 360° = 90°.", "100° tidak sesuai perbandingan 10/40."] },
  { type: "statements", topic: TABEL_FREKUENSI_TOPIC, level: "Medium", prompt: "Dari 40 data, kelas 60–69 berfrekuensi 8. Tentukan benar atau salah.",
    hint: "Frekuensi relatif = f ÷ n.",
    statements: [
      { text: "Frekuensi relatif kelas itu 20%.", correct: true, why: "8 ÷ 40 = 0,2 = 20%." },
      { text: "Ada 32 data di luar kelas itu.", correct: true, why: "40 − 8 = 32." },
      { text: "Rata-rata seluruh data pasti berada di kelas itu.", correct: false, why: "Satu frekuensi kelas tidak menentukan letak rata-rata." },
    ] },
  { topic: TABEL_FREKUENSI_TOPIC, level: "Easy", prompt: "Pada tabel frekuensi, jumlah semua frekuensi sama dengan …", options: ["banyak kelas", "banyak data", "nilai tertinggi", "rata-rata data"], answer: 1,
    hint: "Setiap data masuk ke tepat satu kelas.",
    why: ["Banyak kelas hanya jumlah barisnya.", "Benar: setiap data masuk tepat satu kelas, sehingga jumlah frekuensi = n.", "Nilai tertinggi tidak terkait dengan jumlah frekuensi.", "Rata-rata dihitung dari nilai, bukan dari jumlah frekuensi."] },
  { topic: TABEL_FREKUENSI_TOPIC, level: "Easy", prompt: "Histogram menggambarkan …", options: ["frekuensi tiap kelas dengan batang bersisian", "hubungan dua variabel dengan titik", "bagian dari keseluruhan dengan juring", "perubahan nilai dengan garis"], answer: 0,
    hint: "Tinggi batang pada histogram menunjukkan apa?",
    why: ["Benar: tinggi batang menunjukkan frekuensi kelas.", "Itu diagram pencar.", "Itu diagram lingkaran.", "Itu diagram garis."] },
  { topic: TABEL_FREKUENSI_TOPIC, level: "Medium", prompt: "Kelas 60–69 memiliki frekuensi 8 dari 40 data. Frekuensi relatifnya adalah …", options: ["8%", "20%", "32%", "5%"], answer: 1,
    hint: "Frekuensi relatif = f ÷ n.",
    why: ["8% memakai frekuensi sebagai persen langsung.", "Benar: 8 / 40 = 0,2 = 20%.", "32 adalah 40 − 8, bukan 8 ÷ 40.", "5 adalah 40 ÷ 8, pembagian terbalik."] },
  { topic: TABEL_FREKUENSI_TOPIC, level: "Medium", prompt: "Frekuensi kelas 50–59, 60–69, 70–79, dan 80–89 berturut-turut adalah 3, 7, 9, dan 4. Kelas modusnya adalah …", options: ["50–59", "60–69", "70–79", "80–89"], answer: 2,
    hint: "Kelas modus adalah kelas dengan frekuensi terbesar.",
    why: ["Frekuensi 3 adalah yang terkecil.", "Frekuensi 7 bukan yang terbesar.", "Benar: frekuensi 9 adalah yang terbesar.", "Frekuensi 4 bukan yang terbesar."] },
  { topic: TABEL_FREKUENSI_TOPIC, level: "Hard", prompt: "Sebuah tabel frekuensi memiliki frekuensi 3, 7, 9, dan 4. Berapa banyak datanya?", options: ["4", "19", "23", "756"], answer: 2,
    hint: "Banyak data adalah jumlah semua frekuensi.",
    why: ["4 adalah banyak kelas.", "19 melewatkan frekuensi kelas terakhir.", "Benar: 3 + 7 + 9 + 4 = 23.", "756 adalah hasil kali 3 × 7 × 9 × 4, bukan jumlah."] },

  { topic: KOMBINASI_TOPIC, level: "Easy", prompt: "Nilai C(5, 2) adalah …", options: ["5", "10", "20", "60"], answer: 1,
    hint: "C(n, r) = n! / (r! (n − r)!).",
    why: ["5 adalah n, bukan C(5, 2).", "Benar: 5! / (2! · 3!) = 120 / 12 = 10.", "20 adalah P(5, 2), yang memperhatikan urutan.", "60 adalah P(5, 3), bukan C(5, 2)."] },
  { topic: KOMBINASI_TOPIC, level: "Easy", prompt: "Situasi manakah yang memakai kombinasi?", options: ["Memilih 3 anggota tim dari 10 siswa", "Menyusun 3 siswa sebagai ketua, wakil, dan sekretaris", "Menyusun kode PIN 4 angka berbeda", "Menentukan urutan juara 1, 2, dan 3"], answer: 0,
    hint: "Kombinasi dipakai ketika urutan tidak penting.",
    why: ["Benar: anggota tim tidak dibedakan urutannya.", "Jabatan berbeda berarti urutan penting (permutasi).", "PIN dengan urutan penting memakai permutasi.", "Urutan juara penting, jadi permutasi."] },
  { topic: KOMBINASI_TOPIC, level: "Medium", prompt: "Berapa cara memilih 3 buku dari 6 buku yang berbeda?", options: ["18", "20", "120", "216"], answer: 1,
    hint: "Urutan memilih buku tidak penting.",
    why: ["18 adalah 6 × 3.", "Benar: C(6, 3) = 6! / (3! · 3!) = 20.", "120 adalah P(6, 3), yang memperhatikan urutan.", "216 adalah 6³, pengambilan dengan pengembalian."] },
  { topic: KOMBINASI_TOPIC, level: "Medium", prompt: "Nilai C(8, 6) sama dengan …", options: ["C(8, 2)", "C(6, 8)", "C(8, 3)", "C(2, 8)"], answer: 0,
    hint: "Memilih 6 unsur sama banyaknya dengan memilih unsur yang tidak diambil.",
    why: ["Benar: C(n, r) = C(n, n − r), sehingga C(8, 6) = C(8, 2) = 28.", "C(6, 8) tidak terdefinisi karena r lebih besar dari n.", "C(8, 3) = 56, bukan 28.", "C(2, 8) tidak terdefinisi karena r lebih besar dari n."] },
  { topic: KOMBINASI_TOPIC, level: "Hard", prompt: "Dari 4 putra dan 3 putri dipilih 2 putra dan 1 putri. Berapa banyak cara memilihnya?", options: ["18", "12", "35", "7"], answer: 0,
    hint: "Hitung pilihan putra dan pilihan putri secara terpisah, lalu kalikan.",
    why: ["Benar: C(4, 2) × C(3, 1) = 6 × 3 = 18.", "12 adalah 4 × 3, hanya memilih 1 putra.", "35 adalah C(7, 3), tanpa membedakan putra dan putri.", "7 adalah 4 + 3, menjumlahkan jumlah orang."] },
];

export const dataPeluang = { topics, questions };