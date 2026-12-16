import { barisanDeret } from "./content/barisanDeret";
import { bilangan } from "./content/bilangan";
import { dataPeluang } from "./content/dataPeluang";
import { geometriDatar } from "./content/geometriDatar";
import { fisika } from "./content/fisika";
import { kimia } from "./content/kimia";
import { pertidaksamaan } from "./content/pertidaksamaan";
import { review } from "./content/review";
export type SubjectId = "geometry" | "algebra" | "trigonometry" | "statistics" | "physics" | "chemistry";
export type Level = "Easy" | "Medium" | "Hard";

interface QuestionBase {
  topic: number; // index of the related topic
  level: Level;
  prompt: string;
  hint: string;
}
/** One correct option. `type` may be left out. */
export interface SingleQuestion extends QuestionBase {
  type?: "single";
  options: string[];
  answer: number;
  why: string[]; // one explanation per option (correct and incorrect)
}
/** Two or more correct options. */
export interface MultiQuestion extends QuestionBase {
  type: "multi";
  options: string[];
  answers: number[];
  why: string[];
}
/** A verdict per statement, e.g. Benar / Salah. */
export interface StatementQuestion extends QuestionBase {
  type: "statements";
  labels?: [string, string]; // [label for true, label for false]; default Benar / Salah
  statements: { text: string; correct: boolean; why: string }[];
}
export type Question = SingleQuestion | MultiQuestion | StatementQuestion;
export interface Topic {
  title: string;
  summary: string;
  explain: string[];
  formulas: string[];
  instructions: string;
  example: { problem: string; steps: string[] };
  intuition?: string; // real-world picture, filled from content/review.ts
  trap?: string; // common TKA mistake
  recall?: { front: string; answer: string; explanation: string }[]; // 3 hand-written recall cards
}
export interface Subject {
  id: SubjectId;
  title: string;
  blurb: string;
  topics: Topic[];
  questions: Question[];
}

export const subjects: Subject[] = [
  {
    id: "geometry",
    title: "Geometri",
    blurb: "Bangun, sudut, luas, volume, dan lingkaran sebagai benda 3D yang bisa kamu putar sendiri.",
    topics: [
      {
        title: "Bangun Ruang",
        summary: "Volume dan luas permukaan kubus, bola, kerucut, limas, dan tabung.",
        explain: [
          "Volume mengukur ruang di dalam bangun, sedangkan luas permukaan mengukur kulit luarnya. Jika semua panjang digandakan, luas permukaan menjadi 4 kali dan volume menjadi 8 kali.",
          "Volume kerucut dan limas tepat sepertiga dari tabung atau prisma dengan alas dan tinggi yang sama.",
        ],
        formulas: ["Kubus: V = a³,  L = 6a²", "Bola: V = 4/3 πr³,  L = 4πr²", "Tabung: V = πr²t,  L = 2πr² + 2πrt", "Kerucut: V = 1/3 πr²t,  L = πr² + πrs,  s = √(r²+t²)", "Limas persegi: V = 1/3 a²t"],
        instructions: "Pilih bangun, lalu geser slidernya. Perhatikan volume tumbuh jauh lebih cepat daripada luas permukaan.",
        example: {
          problem: "Sebuah kerucut berjari-jari 3 dan tingginya 4. Tentukan volume dan luas permukaannya.",
          steps: ["Garis pelukis s = √(3² + 4²) = 5.", "Volume = 1/3 · π · 3² · 4 = 12π ≈ 37.70.", "Luas permukaan = π·3² + π·3·5 = 24π ≈ 75.40."],
        },
      },
      {
        title: "Lingkaran",
        summary: "Keliling, luas, busur, dan juring.",
        explain: ["Keliling adalah jarak mengitari lingkaran, luas adalah daerah di dalamnya. Keduanya hanya bergantung pada jari-jari.", "Juring adalah potongan lingkaran. Panjang busur dan luasnya sebanding dengan sudut juring terhadap satu putaran penuh."],
        formulas: ["K = 2πr", "L = πr²", "Panjang busur = rθ  (θ dalam radian)", "Luas juring = ½ r²θ"],
        instructions: "Ubah jari-jari, lalu geser sudut juring dan bandingkan panjang busur serta luasnya.",
        example: {
          problem: "Sebuah juring berjari-jari 6 dan bersudut 60°. Tentukan luasnya.",
          steps: ["60° = π/3 radian.", "Luas = ½ · 6² · π/3 = 6π ≈ 18.85."],
        },
      },
      {
        title: "Sudut",
        summary: "Sudut lancip, siku-siku, tumpul, berpenyiku, dan berpelurus.",
        explain: ["Sudut diukur dari besar putaran antara dua sinar garis. Jumlah sudut segitiga 180°, begitu juga sudut pada garis lurus.", "Dua garis yang berpotongan membentuk sudut bertolak belakang yang selalu sama besar."],
        formulas: ["Berpenyiku: a + b = 90°", "Berpelurus: a + b = 180°", "Segitiga: A + B + C = 180°"],
        instructions: "Geser sudut melewati 90° dan 180°, lalu perhatikan jenis sudut dan pasangannya berubah.",
        example: {
          problem: "Dua sudut saling berpelurus. Besarnya 2x + 10 dan 3x + 20. Tentukan x.",
          steps: ["(2x + 10) + (3x + 20) = 180.", "5x + 30 = 180, sehingga x = 30.", "Kedua sudut itu 70° dan 110°."],
        },
      },
      ...geometriDatar.topics,
    ],
    questions: [
      {
        topic: 0, level: "Easy", prompt: "Sebuah kubus memiliki rusuk 4 cm. Berapa volumenya?", options: ["16 cm³", "48 cm³", "64 cm³", "12 cm³"], answer: 2,
        hint: "Volume kubus adalah rusuk dikali dirinya sendiri tiga kali.",
        why: ["16 adalah luas satu sisi (4²), bukan volume.", "48 adalah 3 × 4², yaitu luas tiga sisi, bukan isi kubus.", "Benar: 4 × 4 × 4 = 64 cm³.", "12 adalah 3 × 4, menjumlahkan rusuk, bukan mengalikannya."],
      },
      {
        topic: 2, level: "Easy", prompt: "Dua sudut segitiga besarnya 50° dan 60°. Berapa sudut ketiganya?", options: ["70°", "80°", "110°", "130°"], answer: 0,
        hint: "Jumlah ketiga sudut segitiga selalu 180°.",
        why: ["Benar: 180° − 50° − 60° = 70°.", "80° membuat jumlah sudut menjadi 190°, bukan 180°.", "110° adalah jumlah dua sudut yang diketahui, bukan sudut yang dicari.", "130° adalah 180 − 50, lupa mengurangi 60°."],
      },
      {
        topic: 1, level: "Medium", prompt: "Keliling sebuah lingkaran 10π. Berapa luasnya?", options: ["10π", "25π", "100π", "5π"], answer: 1,
        hint: "Gunakan K = 2πr untuk mencari r, lalu L = πr².",
        why: ["10π adalah kelilingnya, bukan luas.", "Benar: 2πr = 10π sehingga r = 5, maka L = π · 25 = 25π.", "100π muncul jika 10 dianggap jari-jari (π · 10²).", "5π hanya πr, kurang satu faktor r."],
      },
      {
        topic: 0, level: "Medium", prompt: "Sebuah kerucut berjari-jari 3 dan tingginya 4. Berapa volumenya?", options: ["12π", "36π", "6π", "24π"], answer: 0,
        hint: "Volume kerucut sepertiga volume tabung dengan alas dan tinggi yang sama.",
        why: ["Benar: 1/3 · π · 3² · 4 = 12π.", "36π adalah volume tabungnya (π · 9 · 4), belum dikali 1/3.", "6π muncul jika jari-jari lupa dikuadratkan.", "24π adalah 2/3 volume tabung, bukan 1/3."],
      },
      {
        topic: 2, level: "Hard", prompt: "Dua garis berpotongan. Satu sudut besarnya (3x + 10)° dan sudut yang bertolak belakang dengannya (5x − 30)°. Berapa besar sudut itu?", options: ["20°", "50°", "70°", "110°"], answer: 2,
        hint: "Sudut bertolak belakang sama besar, jadi samakan kedua bentuk lalu cari x.",
        why: ["20 adalah nilai x, bukan besar sudutnya.", "50 tidak memenuhi kedua bentuk untuk nilai x yang benar.", "Benar: 3x + 10 = 5x − 30 menghasilkan x = 20, jadi sudutnya 3(20) + 10 = 70°.", "110° adalah sudut pelurusnya (180 − 70), bukan sudut bertolak belakang."],
      },
      {
        topic: 0, level: "Hard", prompt: "Jari-jari sebuah bola digandakan. Volumenya menjadi berapa kali semula?", options: ["2", "4", "8", "16"], answer: 2,
        hint: "Volume bergantung pada r³.",
        why: ["2 benar jika volume sebanding dengan r, padahal sebanding dengan r³.", "4 adalah faktor untuk luas permukaan (r²), bukan volume.", "Benar: V ∝ r³ sehingga (2r)³ = 8r³, yaitu 8 kali.", "16 berarti volume sebanding dengan r⁴."],
      },
      {
        topic: 1, level: "Easy", prompt: "Sebuah lingkaran berjari-jari 7. Berapa kelilingnya?", options: ["7π", "14π", "49π", "28π"], answer: 1,
        hint: "Keliling lingkaran adalah 2πr.",
        why: ["7π hanya πr, kurang faktor 2.", "Benar: 2π · 7 = 14π.", "49π adalah luasnya (πr²), bukan keliling.", "28π dua kali lipat dari jawaban yang benar."],
      },
      {
        topic: 0, level: "Medium", prompt: "Sebuah tabung berjari-jari 2 dan tingginya 5. Berapa volumenya?", options: ["10π", "20π", "40π", "100π"], answer: 1,
        hint: "Volume tabung adalah πr²t.",
        why: ["10π adalah π · r · t, jari-jari lupa dikuadratkan.", "Benar: π · 2² · 5 = 20π.", "40π dua kali volume yang benar.", "100π mengkuadratkan r · t, padahal hanya r yang dikuadratkan."],
      },
      ...geometriDatar.questions,
    ],
  },
  {
    id: "algebra",
    title: "Aljabar",
    blurb: "Persamaan, fungsi, dan suku banyak sebagai garis, kurva, dan permukaan yang bisa digeser.",
    topics: [
      {
        title: "Fungsi Linear",
        summary: "Gradien, titik potong, dan menyelesaikan persamaan linear.",
        explain: ["Fungsi linear y = mx + b membentuk garis lurus. Gradien m adalah kenaikan setiap satu langkah ke kanan, dan b adalah titik potong garis dengan sumbu y.", "Menyelesaikan mx + b = 0 berarti mencari titik potong garis dengan sumbu x."],
        formulas: ["y = mx + b", "m = (y₂ − y₁) / (x₂ − x₁)", "Akar: x = −b / m"],
        instructions: "Ubah m dan b, lalu seret titik biru di sepanjang garis untuk membaca koordinatnya.",
        example: {
          problem: "Tentukan persamaan garis yang melalui (1, 2) dan (3, 8).",
          steps: ["Gradien m = (8 − 2) / (3 − 1) = 3.", "Masukkan (1, 2) ke y = 3x + b: 2 = 3 + b, jadi b = −1.", "Persamaannya y = 3x − 1."],
        },
      },
      {
        title: "Fungsi Kuadrat",
        summary: "Parabola, titik puncak, akar, dan diskriminan.",
        explain: ["Fungsi kuadrat y = ax² + bx + c berbentuk parabola. Akarnya adalah titik potong dengan sumbu x, dan diskriminan b² − 4ac menunjukkan banyaknya akar real.", "Titik puncak adalah titik balik parabola, di x = −b / 2a."],
        formulas: ["y = ax² + bx + c", "x = (−b ± √(b² − 4ac)) / 2a", "Puncak x = −b / 2a", "D > 0: dua akar,  D = 0: satu,  D < 0: tidak ada"],
        instructions: "Ubah a, b, dan c, lalu lihat akar muncul dan hilang saat tanda diskriminan berubah.",
        example: {
          problem: "Selesaikan x² − 5x + 6 = 0.",
          steps: ["Cari dua bilangan yang hasil kalinya 6 dan jumlahnya −5: −2 dan −3.", "Faktorkan: (x − 2)(x − 3) = 0.", "Jadi x = 2 atau x = 3."],
        },
      },
      {
        title: "Permukaan 3D",
        summary: "Fungsi dua variabel yang digambar sebagai permukaan.",
        explain: ["Fungsi z = f(x, y) punya dua masukan, sehingga grafiknya berupa permukaan. Setiap titik (x, y) di lantai memiliki ketinggian z di atasnya.", "Mengubah tanda satu suku mengubah bentuk mangkuk menjadi pelana."],
        formulas: ["Mangkuk: z = x² + y²", "Pelana: z = x² − y²", "Riak: z = 3 sin(√(x² + y²))"],
        instructions: "Pilih permukaan, lalu geser x dan y untuk memindahkan penanda dan membaca tingginya.",
        example: {
          problem: "Tentukan z pada pelana z = x² − y² di titik (3, −4).",
          steps: ["Substitusi: z = 3² − (−4)².", "z = 9 − 16 = −7."],
        },
      },
      {
        title: "Eksponen & Logaritma",
        summary: "Pertumbuhan eksponensial, logaritma sebagai kebalikannya, dan sifat eksponen.",
        explain: ["Fungsi eksponen y = bˣ dikalikan b setiap x bertambah 1. Logaritma menanyakan sebaliknya: log_b(y) adalah pangkat untuk b agar hasilnya y.", "Karena saling membalik, grafik bˣ dan log_b(x) merupakan cermin satu sama lain terhadap garis y = x."],
        formulas: ["bˣ · bʸ = bˣ⁺ʸ", "bˣ / bʸ = bˣ⁻ʸ", "(bˣ)ʸ = bˣʸ", "log_b(y) = x  ⇔  bˣ = y", "log_b(MN) = log_b M + log_b N"],
        instructions: "Ubah basis dan x. Bandingkan kurva biru bˣ dengan kurva gelap log_b(x), keduanya bercermin pada garis putus-putus.",
        example: {
          problem: "Selesaikan 2⁽ˣ⁺¹⁾ = 32.",
          steps: ["Tulis 32 sebagai pangkat 2: 32 = 2⁵.", "Basisnya sama, maka pangkatnya sama: x + 1 = 5.", "Jadi x = 4."],
        },
      },
      {
        title: "Sistem Persamaan",
        summary: "Dua garis dan titik tempat keduanya bertemu.",
        explain: ["Sistem persamaan adalah beberapa persamaan yang harus benar sekaligus. Untuk dua garis, penyelesaiannya adalah titik yang dilalui keduanya.", "Dua garis dengan gradien berbeda berpotongan tepat sekali. Jika gradiennya sama, keduanya sejajar (tanpa solusi) atau berimpit (tak hingga solusi)."],
        formulas: ["m₁x + b₁ = m₂x + b₂", "x = (b₂ − b₁) / (m₁ − m₂)", "Gradien sama, b beda: tidak ada solusi", "Gradien dan b sama: tak hingga solusi"],
        instructions: "Atur kedua garis dan perhatikan titik potong merah. Samakan gradiennya untuk melihat garis sejajar.",
        example: {
          problem: "Selesaikan y = x + 1 dan y = 2x − 1.",
          steps: ["Samakan: x + 1 = 2x − 1.", "Diperoleh x = 2.", "Substitusi: y = 2 + 1 = 3, jadi garisnya bertemu di (2, 3)."],
        },
      },
      barisanDeret.topic,
      ...bilangan.topics,
      pertidaksamaan.topic,
    ],
    questions: [
      {
        topic: 0, level: "Easy", prompt: "Berapa gradien garis yang melalui (1, 2) dan (3, 8)?", options: ["2", "3", "6", "1/3"], answer: 1,
        hint: "Gradien adalah perubahan y dibagi perubahan x.",
        why: ["2 adalah perubahan x (3 − 1), bukan gradien.", "Benar: (8 − 2) / (3 − 1) = 6 / 2 = 3.", "6 baru perubahan y, masih harus dibagi perubahan x.", "1/3 terbalik, yaitu perubahan x dibagi perubahan y."],
      },
      {
        topic: 0, level: "Easy", prompt: "Selesaikan 3x + 7 = 22.", options: ["x = 3", "x = 5", "x = 7", "x = 29/3"], answer: 1,
        hint: "Kurangi kedua ruas dengan 7, lalu bagi.",
        why: ["x = 3 menghasilkan 3·3 + 7 = 16, bukan 22.", "Benar: 3x = 15, jadi x = 5.", "x = 7 menghasilkan 28, bukan 22.", "29/3 muncul jika 7 ditambahkan, bukan dikurangkan."],
      },
      {
        topic: 1, level: "Medium", prompt: "Apa penyelesaian x² − 5x + 6 = 0?", options: ["x = 2 dan x = 3", "x = −2 dan x = −3", "x = 1 dan x = 6", "x = −1 dan x = −6"], answer: 0,
        hint: "Cari dua bilangan yang hasil kalinya 6 dan jumlahnya −5.",
        why: ["Benar: (x − 2)(x − 3) = 0.", "Faktor (x + 2)(x + 3) menghasilkan x² + 5x + 6, bukan soal ini.", "1 dan 6 hasil kalinya 6, tetapi jumlahnya 7.", "−1 dan −6 jumlahnya −7, dan tanda akarnya terbalik."],
      },
      {
        topic: 2, level: "Medium", prompt: "Pada permukaan z = x² − y², berapa z di titik (3, −4)?", options: ["25", "−7", "7", "−25"], answer: 1,
        hint: "Kuadratkan tiap koordinat. Bilangan negatif dikuadratkan menjadi positif.",
        why: ["25 muncul dari x² + y², yaitu permukaan mangkuk, bukan pelana.", "Benar: 3² − (−4)² = 9 − 16 = −7.", "7 besarnya benar tetapi tandanya salah: x² lebih kecil dari y².", "−25 berasal dari −(x² + y²)."],
      },
      {
        topic: 1, level: "Hard", prompt: "Di mana titik puncak y = x² − 6x + 5?", options: ["(3, −4)", "(−3, −4)", "(3, 4)", "(6, 5)"], answer: 0,
        hint: "Puncak memiliki x = −b / 2a. Substitusikan x itu untuk mencari y.",
        why: ["Benar: x = 6 / 2 = 3 dan y = 9 − 18 + 5 = −4.", "Tanda x salah: −b / 2a = −(−6) / 2 = 3.", "Tanda y salah: 9 − 18 + 5 adalah −4.", "(6, 5) hanya −b dan c, bukan titik puncak."],
      },
      {
        topic: 1, level: "Hard", prompt: "Berapa banyak penyelesaian real dari 2x² + 3x + 5 = 0?", options: ["Tidak ada", "Satu", "Dua", "Tak hingga"], answer: 0,
        hint: "Hitung diskriminan b² − 4ac dan lihat tandanya.",
        why: ["Benar: D = 9 − 4·2·5 = −31 < 0, parabola tidak menyentuh sumbu x.", "Satu penyelesaian real terjadi jika D = 0.", "Dua penyelesaian real perlu D > 0, padahal D negatif.", "Tak hingga solusi hanya untuk identitas seperti 0 = 0."],
      },
      {
        topic: 3, level: "Easy", prompt: "Berapa log₂ 32?", options: ["4", "5", "16", "6"], answer: 1,
        hint: "2 pangkat berapa hasilnya 32?",
        why: ["4 adalah log₂ 16, karena 2⁴ = 16.", "Benar: 2⁵ = 32.", "16 adalah setengah dari 32, bukan pangkatnya.", "6 adalah log₂ 64, karena 2⁶ = 64."],
      },
      {
        topic: 3, level: "Medium", prompt: "Sederhanakan 2³ · 2⁴.", options: ["2⁷", "2¹²", "4⁷", "2⁻¹"], answer: 0,
        hint: "Saat mengalikan pangkat berbasis sama, apa yang terjadi pada pangkatnya?",
        why: ["Benar: pangkatnya dijumlahkan, 2³ · 2⁴ = 2⁷ = 128.", "2¹² mengalikan pangkat, itu aturan untuk (2³)⁴.", "4⁷ mengalikan basis, padahal basisnya tetap 2.", "2⁻¹ mengurangkan pangkat, itu aturan pembagian."],
      },
      {
        topic: 3, level: "Hard", prompt: "Selesaikan 3^(x + 1) = 81.", options: ["x = 2", "x = 3", "x = 4", "x = 80"], answer: 1,
        hint: "Tulis 81 sebagai pangkat 3, lalu samakan pangkatnya.",
        why: ["x = 2 menghasilkan 3³ = 27, bukan 81.", "Benar: 81 = 3⁴, jadi x + 1 = 4 dan x = 3.", "x = 4 lupa bahwa pangkatnya x + 1, bukan x.", "x = 80 mengurangi 81 dengan 1, padahal pangkat tidak begitu."],
      },
      {
        topic: 4, level: "Easy", prompt: "Di mana y = x + 1 dan y = 2x − 1 berpotongan?", options: ["(1, 2)", "(2, 3)", "(3, 4)", "(0, 1)"], answer: 1,
        hint: "Samakan x + 1 dengan 2x − 1, cari x, lalu y.",
        why: ["(1, 2) ada di garis pertama, tetapi garis kedua memberi 1, bukan 2.", "Benar: x + 1 = 2x − 1 memberi x = 2, dan y = 3 pada kedua garis.", "(3, 4) ada di garis pertama, tetapi garis kedua memberi 5.", "(0, 1) ada di garis pertama, tetapi garis kedua memberi −1."],
      },
      {
        topic: 4, level: "Medium", prompt: "Berapa banyak solusi sistem y = 2x + 3 dan y = 2x − 5?", options: ["Tidak ada", "Satu", "Dua", "Tak hingga"], answer: 0,
        hint: "Bandingkan gradiennya. Apa artinya jika gradien dua garis sama?",
        why: ["Benar: gradiennya sama dan titik potong sumbu y berbeda, jadi garisnya sejajar.", "Satu solusi perlu gradien yang berbeda.", "Dua garis lurus paling banyak berpotongan sekali.", "Tak hingga solusi terjadi jika kedua persamaan adalah garis yang sama."],
      },
      {
        topic: 4, level: "Hard", prompt: "Selesaikan x + y = 10 dan x − y = 4.", options: ["(7, 3)", "(3, 7)", "(6, 4)", "(14, −4)"], answer: 0,
        hint: "Jumlahkan kedua persamaan untuk menghilangkan y.",
        why: ["Benar: dijumlahkan menjadi 2x = 14, jadi x = 7 dan y = 3.", "(3, 7) tertukar: 3 − 7 = −4, bukan 4.", "(6, 4) berjumlah 10 tetapi 6 − 4 = 2.", "(14, −4) berjumlah 10 tetapi selisihnya 18."],
      },
      ...barisanDeret.questions,
      ...bilangan.questions,
      ...pertidaksamaan.questions,
    ],
  },
  {
    id: "trigonometry",
    title: "Trigonometri",
    blurb: "Sinus, kosinus, dan tangen sebagai ukuran hidup pada segitiga, lingkaran satuan, dan gelombang.",
    topics: [
      {
        title: "Lingkaran Satuan",
        summary: "Sinus dan kosinus sebagai koordinat pada lingkaran berjari-jari 1.",
        explain: ["Pada lingkaran satuan, titik pada sudut θ adalah (cos θ, sin θ). Sinus adalah tingginya, kosinus adalah jarak mendatarnya.", "Tangen adalah panjang ruas pada garis x = 1, yang membesar tanpa batas mendekati 90°."],
        formulas: ["(x, y) = (cos θ, sin θ)", "tan θ = sin θ / cos θ", "sin²θ + cos²θ = 1"],
        instructions: "Seret titik mengelilingi lingkaran, atau pakai slider, dan amati ruas sin, cos, dan tan.",
        example: {
          problem: "Tentukan cos 120°.",
          steps: ["120° ada di kuadran II dengan sudut acuan 60°.", "cos 60° = 1/2, dan kosinus negatif di kuadran II.", "Jadi cos 120° = −1/2."],
        },
      },
      {
        title: "Segitiga Siku-siku",
        summary: "Perbandingan trigonometri dan mencari panjang sisi.",
        explain: ["Pada segitiga siku-siku, perbandingan sisinya hanya bergantung pada sudut. Sinus = depan/miring, kosinus = samping/miring, tangen = depan/samping.", "Dengan satu sisi dan satu sudut, semua sisi lain bisa dicari."],
        formulas: ["sin θ = depan / miring", "cos θ = samping / miring", "tan θ = depan / samping", "a² + b² = c²"],
        instructions: "Ubah sudut dan sisi miring, lalu bandingkan panjang sisi dengan perbandingannya.",
        example: {
          problem: "Tangga 8 m bersandar membentuk sudut 60° dengan tanah. Berapa tinggi yang dicapai?",
          steps: ["Tinggi adalah sisi depan sudut 60°, tangga adalah sisi miring.", "tinggi = 8 · sin 60° = 8 · √3/2 = 4√3 ≈ 6.93 m."],
        },
      },
      {
        title: "Gelombang",
        summary: "Sinus dan kosinus sebagai bayangan titik yang berputar.",
        explain: ["Titik yang bergerak melingkar menghasilkan bayangan di dinding. Tinggi bayangannya membentuk gelombang sinus, posisi sampingnya gelombang kosinus.", "Pada y = sin(bx), periodenya 2π / b."],
        formulas: ["y = A sin(bx)", "Periode = 2π / b", "Amplitudo = |A|"],
        instructions: "Geser sudut: titik pada heliks membentuk gelombang sinus di dinding dan kosinus di lantai.",
        example: {
          problem: "Tentukan periode y = sin(2x).",
          steps: ["Periode = 2π / b dengan b = 2.", "Periode = π."],
        },
      },
    ],
    questions: [
      {
        topic: 0, level: "Easy", prompt: "Berapa sin 30°?", options: ["√3/2", "1/2", "1", "√2/2"], answer: 1,
        hint: "Ingat segitiga 30°-60°-90° dengan sisi 1, √3, dan 2.",
        why: ["√3/2 adalah sin 60° (dan cos 30°).", "Benar: depan / miring = 1 / 2.", "1 adalah sin 90°.", "√2/2 adalah sin 45°."],
      },
      {
        topic: 1, level: "Easy", prompt: "Pada segitiga siku-siku, perbandingan manakah yang merupakan tan θ?", options: ["miring / depan", "samping / miring", "depan / samping", "depan / miring"], answer: 2,
        hint: "Tangen adalah sisi depan dibanding sisi samping.",
        why: ["Miring per depan adalah kosekan.", "Samping per miring adalah kosinus.", "Benar: tan θ = depan / samping.", "Depan per miring adalah sinus."],
      },
      {
        topic: 1, level: "Medium", prompt: "Segitiga siku-siku memiliki sisi miring 10 dan sudut 30°. Berapa panjang sisi di depan sudut itu?", options: ["5", "5√3", "10/√3", "20"], answer: 0,
        hint: "Sisi depan dan sisi miring dihubungkan oleh sinus.",
        why: ["Benar: depan = 10 · sin 30° = 10 · 1/2 = 5.", "5√3 adalah sisi samping (10 · cos 30°).", "10/√3 sama dengan 10 · tan 30°, hanya berlaku jika 10 adalah sisi samping.", "20 lebih panjang dari sisi miring, tidak mungkin."],
      },
      {
        topic: 0, level: "Medium", prompt: "Berapa cos 120°?", options: ["1/2", "−1/2", "√3/2", "−√3/2"], answer: 1,
        hint: "120° di kuadran II, koordinat x negatif. Sudut acuannya 60°.",
        why: ["Besarnya benar, tetapi kosinus negatif di kuadran II.", "Benar: cos 120° = −cos 60° = −1/2.", "√3/2 adalah cos 30°.", "−√3/2 adalah cos 150°."],
      },
      {
        topic: 2, level: "Medium", prompt: "Berapa periode y = sin(2x)?", options: ["π/2", "π", "2π", "4π"], answer: 1,
        hint: "Periode = 2π dibagi koefisien x.",
        why: ["π/2 adalah periode sin(4x).", "Benar: 2π / 2 = π, gelombangnya berulang dua kali lebih cepat.", "2π adalah periode sin(x).", "4π adalah periode sin(x/2); koefisien membagi, bukan mengalikan."],
      },
      {
        topic: 1, level: "Hard", prompt: "Tangga 8 m bersandar di dinding membentuk sudut 60° dengan tanah. Berapa tinggi dinding yang dicapai?", options: ["4 m", "4√3 m", "8√3 m", "8/√3 m"], answer: 1,
        hint: "Tinggi ada di depan sudut 60° dan tangga adalah sisi miring.",
        why: ["4 m adalah jarak mendatar ke dinding (8 cos 60°).", "Benar: 8 · sin 60° = 8 · √3/2 = 4√3 ≈ 6.93 m.", "8√3 lebih panjang dari tangganya, tidak mungkin.", "8/√3 membagi, seharusnya mengalikan dengan sinus."],
      },
      {
        topic: 0, level: "Hard", prompt: "Jika sin θ = 3/5 dan θ di kuadran II, berapa cos θ?", options: ["4/5", "−4/5", "3/4", "−3/4"], answer: 1,
        hint: "Gunakan sin²θ + cos²θ = 1, lalu tentukan tanda dari kuadrannya.",
        why: ["Besarnya benar, tetapi kosinus negatif di kuadran II.", "Benar: cos² = 1 − 9/25 = 16/25, jadi cos = ±4/5, dan negatif di kuadran II.", "3/4 adalah besar tan θ, bukan kosinus.", "−3/4 adalah tan θ sudut ini, bukan kosinus."],
      },
      {
        topic: 2, level: "Easy", prompt: "Berapa amplitudo y = 3 sin x?", options: ["1", "3", "2π", "6"], answer: 1,
        hint: "Amplitudo adalah tinggi gelombang dari garis tengahnya.",
        why: ["1 adalah amplitudo sin x.", "Benar: faktor 3 meregangkan gelombang hingga tinggi 3.", "2π adalah periode, bukan amplitudo.", "6 adalah jarak puncak ke lembah, dua kali amplitudo."],
      },
      {
        topic: 0, level: "Medium", prompt: "Berapa sin 150°?", options: ["−1/2", "1/2", "√3/2", "−√3/2"], answer: 1,
        hint: "150° di kuadran II dengan sudut acuan 30°. Apakah sinus positif di sana?",
        why: ["Tandanya salah: sinus positif di kuadran II.", "Benar: sin 150° = sin 30° = 1/2.", "√3/2 adalah sin 120°.", "−√3/2 adalah sin 240°."],
      },
    ],
  },
  {
    id: "statistics",
    title: "Statistika & Peluang",
    blurb: "Mean, median, modus, dan peluang lewat data 3D serta distribusi peluang.",
    topics: [
      {
        title: "Kumpulan Data",
        summary: "Mean, median, modus, dan pengaruh pencilan.",
        explain: ["Mean adalah titik keseimbangan data, median adalah nilai tengah setelah diurutkan, dan modus adalah nilai yang paling sering muncul.", "Pencilan menarik mean ke arahnya, tetapi hampir tidak menggeser median."],
        formulas: ["Mean = jumlah / banyak data", "Median = nilai tengah data terurut", "Modus = nilai tersering", "Jangkauan = maks − min"],
        instructions: "Gunakan + dan − di bawah tiap batang untuk mengubah data. Bidang biru adalah mean, garis gelap adalah median.",
        example: {
          problem: "Tentukan mean dan median dari 2, 3, 3, 4, 18.",
          steps: ["Mean = (2 + 3 + 3 + 4 + 18) / 5 = 6.", "Median = 3 (nilai tengah data terurut).", "Pencilan 18 menarik mean jauh di atas median."],
        },
      },
      {
        title: "Peluang Dadu",
        summary: "Ruang sampel, serta peluang percobaan dan peluang teoretis.",
        explain: ["Dua dadu memiliki 36 hasil yang sama mungkin. Jumlah 7 bisa terjadi dengan 6 cara, jumlah 2 hanya 1 cara.", "Makin banyak lemparan, makin dekat hasil percobaan dengan peluang teoretis."],
        formulas: ["P(kejadian) = hasil yang diinginkan / semua hasil", "P(jumlah = 7) = 6/36 = 1/6", "Peluang percobaan = frekuensi / banyak lemparan"],
        instructions: "Lempar dadu berkali-kali. Batang biru (percobaan) akan mendekati batang abu-abu (teori).",
        example: {
          problem: "Tentukan peluang jumlah dua dadu adil sama dengan 7.",
          steps: ["Pasangan berjumlah 7: (1,6) (2,5) (3,4) (4,3) (5,2) (6,1), ada 6 pasang.", "P = 6 / 36 = 1/6."],
        },
      },
      {
        title: "Distribusi Binomial",
        summary: "Percobaan ya/tidak berulang beserta peluangnya.",
        explain: ["Percobaan binomial terdiri dari n percobaan saling bebas, masing-masing dengan peluang sukses p. Batang menunjukkan peluang tepat k sukses.", "Rata-rata banyaknya sukses adalah np."],
        formulas: ["P(X = k) = C(n,k) pᵏ (1−p)ⁿ⁻ᵏ", "Mean = np", "Simpangan baku = √(np(1−p))"],
        instructions: "Ubah n dan p. Geser k untuk menyorot P(X ≤ k) dan baca peluangnya.",
        example: {
          problem: "Tentukan peluang muncul minimal satu gambar dalam 3 lemparan koin adil.",
          steps: ["P(tanpa gambar) = (1/2)³ = 1/8.", "P(minimal satu) = 1 − 1/8 = 7/8."],
        },
      },
      ...dataPeluang.topics,
    ],
    questions: [
      {
        topic: 0, level: "Easy", prompt: "Berapa mean dari 2, 4, 6, 8, 10?", options: ["5", "6", "8", "30"], answer: 1,
        hint: "Jumlahkan semua, lalu bagi dengan banyak data.",
        why: ["5 adalah banyak data, bukan mean.", "Benar: 30 / 5 = 6.", "8 adalah nilai terbesar kedua, bukan mean.", "30 adalah jumlahnya, masih harus dibagi 5."],
      },
      {
        topic: 0, level: "Easy", prompt: "Berapa median dari 3, 9, 1, 7, 10?", options: ["1", "6", "7", "10"], answer: 2,
        hint: "Urutkan dulu, lalu ambil nilai tengahnya.",
        why: ["1 ada di tengah data yang belum diurutkan.", "6 adalah mean (30 / 5), bukan median.", "Benar: urutannya 1, 3, 7, 9, 10, jadi nilai tengahnya 7.", "10 adalah nilai terbesar."],
      },
      {
        topic: 1, level: "Medium", prompt: "Dua dadu adil dilempar. Berapa peluang jumlahnya 7?", options: ["1/12", "1/6", "7/36", "1/7"], answer: 1,
        hint: "Daftar pasangan berjumlah 7, lalu bagi dengan 36.",
        why: ["1/12 berarti 3 dari 36 pasang, padahal ada 6.", "Benar: 6 pasang / 36 = 1/6.", "7/36 mencampur jumlah yang dicari dengan banyak pasangan.", "1/7 menganggap semua jumlah sama mungkin, padahal tidak."],
      },
      {
        topic: 0, level: "Medium", prompt: "Lima bilangan memiliki mean 12. Bilangan keenam, 18, ditambahkan. Berapa mean barunya?", options: ["12", "13", "14", "15"], answer: 1,
        hint: "Cari jumlah awal dari mean, tambahkan 18, lalu bagi 6.",
        why: ["12 hanya benar jika bilangan baru juga 12.", "Benar: jumlah awal 60, jumlah baru 78, dan 78 / 6 = 13.", "14 perlu jumlah 84, artinya bilangan keenamnya 24.", "15 hanya rata-rata 12 dan 18, mengabaikan bobot lima bilangan."],
      },
      {
        topic: 2, level: "Hard", prompt: "Sebuah koin adil dilempar 3 kali. Berapa peluang muncul minimal satu gambar?", options: ["1/8", "3/8", "7/8", "1/2"], answer: 2,
        hint: "Lebih mudah mencari peluang tanpa gambar, lalu kurangkan dari 1.",
        why: ["1/8 adalah peluang semuanya gambar (atau semuanya angka).", "3/8 adalah peluang tepat satu gambar.", "Benar: 1 − P(tanpa gambar) = 1 − 1/8 = 7/8.", "1/2 adalah peluang untuk satu lemparan."],
      },
      {
        topic: 0, level: "Hard", prompt: "Data: 2, 3, 3, 4, 18. Ukuran mana yang paling mewakili nilai tipikal?", options: ["Mean", "Median", "Jangkauan", "Jumlah"], answer: 1,
        hint: "Ukuran mana yang paling tidak terpengaruh nilai ekstrem 18?",
        why: ["Mean bernilai 6, lebih tinggi dari empat data karena tertarik pencilan.", "Benar: median 3 tidak terpengaruh besarnya pencilan.", "Jangkauan (16) mengukur sebaran, bukan nilai tipikal.", "Jumlah mengukur total, bukan nilai tipikal."],
      },
      {
        topic: 1, level: "Easy", prompt: "Berapa peluang muncul angka 4 atau 5 pada satu dadu adil?", options: ["1/6", "1/3", "1/2", "2/3"], answer: 1,
        hint: "Hitung sisi yang diinginkan lalu bagi 6.",
        why: ["1/6 hanya menghitung satu sisi.", "Benar: 2 sisi dari 6 adalah 1/3.", "1/2 berarti tiga sisi.", "2/3 berarti empat sisi."],
      },
      {
        topic: 2, level: "Medium", prompt: "Percobaan binomial dengan n = 10 dan p = 0.3. Berapa rata-rata banyaknya sukses?", options: ["0.3", "3", "7", "10"], answer: 1,
        hint: "Mean binomial adalah n dikali p.",
        why: ["0.3 adalah peluang tiap percobaan, bukan banyak sukses.", "Benar: np = 10 × 0.3 = 3.", "7 adalah n(1 − p), banyak gagal yang diharapkan.", "10 adalah banyak percobaan."],
      },
      ...dataPeluang.questions,
    ],
  },
  {
    id: "physics",
    title: "Fisika",
    blurb: "Dari gerak, gaya, fluida, gelombang, kalor sampai listrik, dengan model 3D yang bisa kamu atur sendiri.",
    topics: [...fisika.topics],
    questions: [...fisika.questions],
  },
  {
    id: "chemistry",
    title: "Kimia",
    blurb: "Dari atom, ikatan, dan mol sampai asam-basa, energi, laju reaksi, dan senyawa karbon.",
    topics: kimia.topics,
    questions: kimia.questions,
  },
];

export const subjectById = (id: SubjectId) => subjects.find((s) => s.id === id)!;
export const levelOrder: Level[] = ["Easy", "Medium", "Hard"];
export const levelLabel: Record<Level, string> = { Easy: "Dasar", Medium: "Menengah", Hard: "Lanjut" };

for (const s of subjects) s.topics.forEach((t, i) => Object.assign(t, review[s.id][i]));
