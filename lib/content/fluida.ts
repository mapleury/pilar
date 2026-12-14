import type { Question, Topic } from "../data";

/** Fisika, Fluida: statis (tekanan, Pascal, Archimedes) dan dinamis (kontinuitas, Bernoulli). Indeks topik Fisika: 7 dan 8. g = 10 m/s². */
export const FLUIDA_STATIS = 7;
export const FLUIDA_DINAMIS = 8;

const topics: Topic[] = [
  {
    title: "Fluida Statis",
    summary: "Tekanan hidrostatis, hukum Pascal, dan hukum Archimedes (terapung, melayang, tenggelam).",
    explain: [
      "Tekanan P = F/A (pascal, 1 Pa = 1 N/m²). Pada fluida diam, tekanan hidrostatis di kedalaman h adalah Pₕ = ρ·g·h. Tekanan mutlak = tekanan udara luar + tekanan hidrostatis. Titik-titik pada kedalaman yang sama dalam satu fluida memiliki tekanan yang sama, tidak bergantung pada bentuk bejana.",
      "Hukum Pascal: tekanan yang diberikan pada fluida dalam ruang tertutup diteruskan sama besar ke segala arah. Pada dongkrak hidrolik F₁/A₁ = F₂/A₂, sehingga gaya kecil pada penampang kecil dapat mengangkat beban besar pada penampang besar.",
      "Hukum Archimedes: benda yang tercelup sebagian atau seluruhnya mendapat gaya apung sebesar berat fluida yang dipindahkan, Fₐ = ρ_f·g·V_tercelup. Benda tenggelam jika ρ_benda > ρ_fluida, melayang jika sama, dan terapung jika lebih kecil, dengan bagian tercelup = ρ_benda / ρ_fluida.",
    ],
    formulas: ["P = F / A", "Pₕ = ρ · g · h", "P_mutlak = P₀ + ρ · g · h", "Pascal: F₁ / A₁ = F₂ / A₂", "Fₐ = ρ_f · g · V_tercelup", "Terapung: V_tercelup / V_benda = ρ_benda / ρ_fluida"],
    instructions: "Atur massa jenis fluida dan massa jenis kubus. Kubus tenggelam jika lebih rapat daripada fluida, dan terapung dengan sebagian tercelup jika kurang rapat. Geser kedalaman untuk membaca tekanan hidrostatis.",
    example: {
      problem: "Sebuah kubus bermassa jenis 600 kg/m³ terapung di air (1000 kg/m³). Berapa bagian volume yang tercelup, dan berapa tekanan hidrostatis pada kedalaman 2 m di air?",
      steps: ["Bagian tercelup = ρ_benda / ρ_fluida = 600 / 1000 = 0.6 (60%).", "Pₕ = ρ · g · h = 1000 · 10 · 2 = 20 000 Pa.", "Jika tekanan udara luar 101 000 Pa, tekanan mutlak ≈ 121 000 Pa."],
    },
  },
  {
    title: "Fluida Dinamis",
    summary: "Debit, persamaan kontinuitas, asas Bernoulli, dan teorema Torricelli.",
    explain: [
      "Fluida ideal tidak termampatkan, tidak kental, dan mengalir tunak. Debit Q = A·v = V/t. Persamaan kontinuitas A₁v₁ = A₂v₂ berarti fluida mengalir lebih cepat pada penampang yang lebih sempit.",
      "Asas Bernoulli: P + ½ρv² + ρgh bernilai tetap sepanjang aliran. Pada pipa mendatar, bagian yang alirannya lebih cepat bertekanan lebih rendah. Penerapannya: gaya angkat sayap pesawat, penyemprot, karburator, dan tabung Pitot.",
      "Teorema Torricelli: kecepatan air yang keluar dari lubang pada kedalaman h di bawah permukaan tangki terbuka adalah v = √(2gh). Air yang keluar kemudian bergerak parabola.",
    ],
    formulas: ["Q = A · v = V / t", "A₁v₁ = A₂v₂", "P + ½ρv² + ρgh = konstan", "Pipa mendatar: P₁ − P₂ = ½ρ (v₂² − v₁²)", "Torricelli: v = √(2gh)"],
    instructions: "Atur jari-jari pipa lebar dan sempit serta kecepatan di pipa lebar. Pipa yang menyempit membuat aliran lebih cepat dan tekanan lebih rendah. Titik-titik adalah partikel air yang mengalir.",
    example: {
      problem: "Air mengalir di pipa mendatar. Penampang 1: 20 cm², kecepatan 2 m/s. Penampang 2: 10 cm². Tentukan v₂ dan selisih tekanan (ρ = 1000 kg/m³).",
      steps: ["Kontinuitas: v₂ = A₁v₁ / A₂ = 20 · 2 / 10 = 4 m/s.", "Bernoulli: P₁ − P₂ = ½ρ (v₂² − v₁²) = ½ · 1000 · (16 − 4).", "P₁ − P₂ = 500 · 12 = 6000 Pa. Tekanan di bagian sempit lebih rendah."],
    },
  },
];

const questions: Question[] = [
  { topic: FLUIDA_STATIS, level: "Easy", prompt: "Tekanan hidrostatis pada kedalaman 5 m di dalam air (ρ = 1000 kg/m³, g = 10 m/s²) adalah …", options: ["50 000 Pa", "5 000 Pa", "500 Pa", "500 000 Pa"], answer: 0,
    hint: "Pₕ = ρ · g · h.",
    why: ["Benar: Pₕ = 1000 · 10 · 5 = 50 000 Pa.", "5 000 Pa kehilangan satu angka nol.", "500 Pa kehilangan dua angka nol.", "500 000 Pa kelebihan satu angka nol."] },
  { topic: FLUIDA_STATIS, level: "Easy", prompt: "Penampang kecil dongkrak hidrolik seluas 10 cm² diberi gaya 50 N. Gaya yang dihasilkan pada penampang 200 cm² adalah …", options: ["1000 N", "2.5 N", "10 000 N", "250 N"], answer: 0,
    hint: "Tekanan sama di kedua penampang: F₁/A₁ = F₂/A₂.",
    why: ["Benar: F₂ = 50 · 200 / 10 = 1000 N.", "2.5 N membalik perbandingan luas (50 · 10 / 200).", "10 000 N mengalikan gaya dengan luas besar tanpa membagi luas kecil.", "250 N menjumlahkan 50 dan 200."] },
  { topic: FLUIDA_STATIS, level: "Medium", prompt: "Balok 2 kg bervolume 4 × 10⁻⁴ m³ dicelupkan seluruhnya ke dalam air (1000 kg/m³, g = 10 m/s²). Gaya apung pada balok adalah …", options: ["4 N", "20 N", "16 N", "0.4 N"], answer: 0,
    hint: "Fₐ = ρ_fluida · g · V_tercelup.",
    why: ["Benar: Fₐ = 1000 · 10 · 4 × 10⁻⁴ = 4 N. Balok tenggelam karena beratnya 20 N.", "20 N adalah berat balok, bukan gaya apung.", "16 N adalah selisih berat dan gaya apung (20 − 4).", "0.4 N salah menggeser koma pada volume."] },
  { topic: FLUIDA_STATIS, level: "Medium", prompt: "Benda bermassa jenis 800 kg/m³ terapung di air (1000 kg/m³). Bagian volume benda yang berada di atas permukaan air adalah …", options: ["20%", "80%", "8%", "50%"], answer: 0,
    hint: "Bagian yang tercelup = ρ_benda / ρ_fluida.",
    why: ["Benar: tercelup 800 / 1000 = 80%, sehingga 20% berada di atas permukaan.", "80% adalah bagian yang tercelup, bukan yang muncul.", "8% salah menggeser koma.", "50% hanya benar jika massa jenis benda setengah massa jenis air."] },
  { topic: FLUIDA_STATIS, level: "Hard", prompt: "Dua bejana berisi air setinggi sama, 0.5 m. Satu bejana sempit dan satu lebar. Tekanan hidrostatis pada dasar kedua bejana …", options: ["sama besar, hanya bergantung pada kedalaman dan massa jenis", "lebih besar pada bejana yang lebar", "lebih besar pada bejana yang sempit", "bergantung pada volume air dalam bejana"], answer: 0,
    hint: "Lihat rumus Pₕ = ρ · g · h. Adakah bentuk atau volume di dalamnya?",
    why: ["Benar: Pₕ = ρ g h sama untuk kedalaman dan fluida yang sama.", "Bejana yang lebar berisi lebih banyak air, tetapi tekanan tidak bergantung pada volume.", "Bentuk bejana yang sempit tidak menambah tekanan.", "Volume tidak muncul dalam rumus tekanan hidrostatis."] },
  { topic: FLUIDA_STATIS, level: "Hard", prompt: "Sebuah benda beratnya 30 N di udara dan terbaca 20 N ketika tercelup seluruhnya dalam air (1000 kg/m³, g = 10 m/s²). Massa jenis benda adalah …", options: ["3000 kg/m³", "1500 kg/m³", "2000 kg/m³", "1000 kg/m³"], answer: 0,
    hint: "Gaya apung = selisih berat di udara dan berat di air. Dari sana cari volume, lalu massa jenis.",
    why: ["Benar: Fₐ = 30 − 20 = 10 N, V = 10 / (1000 · 10) = 10⁻³ m³, m = 3 kg, sehingga ρ = 3 / 10⁻³ = 3000 kg/m³.", "1500 kg/m³ memakai 20 N (berat dalam air) sebagai gaya apung.", "2000 kg/m³ adalah 20 / 10 × 1000, memakai berat dalam air dan bukan berat di udara.", "1000 kg/m³ berarti benda melayang dan terbaca 0 N di dalam air, padahal terbaca 20 N."] },

  { topic: FLUIDA_DINAMIS, level: "Easy", prompt: "Air mengalir dari pipa berpenampang 8 cm² ke pipa berpenampang 2 cm². Jika kecepatan di pipa besar 1 m/s, kecepatan di pipa kecil adalah …", options: ["4 m/s", "0.25 m/s", "16 m/s", "8 m/s"], answer: 0,
    hint: "A₁v₁ = A₂v₂.",
    why: ["Benar: v₂ = 8 · 1 / 2 = 4 m/s.", "0.25 m/s membalik perbandingan luas.", "16 m/s mengalikan luas besar dengan luas kecil.", "8 m/s hanya memakai luas pipa besar."] },
  { topic: FLUIDA_DINAMIS, level: "Easy", prompt: "Pada pipa mendatar, menurut asas Bernoulli, bagian pipa yang alirannya paling cepat memiliki tekanan …", options: ["paling kecil", "paling besar", "sama dengan bagian lain", "sama dengan nol"], answer: 0,
    hint: "P + ½ρv² konstan pada ketinggian yang sama.",
    why: ["Benar: ½ρv² bertambah ketika v besar, sehingga P harus berkurang.", "Tekanan terbesar ada di bagian yang alirannya paling lambat.", "Tekanan sama hanya jika kecepatannya sama.", "Tekanan tidak harus nol, hanya lebih rendah."] },
  { topic: FLUIDA_DINAMIS, level: "Medium", prompt: "Air (1000 kg/m³) mengalir di pipa mendatar. Kecepatan di bagian lebar 2 m/s dan di bagian sempit 6 m/s. Selisih tekanan P₁ − P₂ adalah …", options: ["16 000 Pa", "8 000 Pa", "20 000 Pa", "32 000 Pa"], answer: 0,
    hint: "P₁ − P₂ = ½ρ (v₂² − v₁²).",
    why: ["Benar: ½ · 1000 · (36 − 4) = 16 000 Pa.", "8 000 Pa mengkuadratkan selisih kecepatan, ½ρ(v₂ − v₁)².", "20 000 Pa menjumlahkan kuadrat kecepatan (36 + 4).", "32 000 Pa lupa faktor ½."] },
  { topic: FLUIDA_DINAMIS, level: "Medium", prompt: "Tangki terbuka berisi air memiliki lubang kecil 1.8 m di bawah permukaan air (g = 10 m/s²). Kecepatan air keluar dari lubang adalah …", options: ["6 m/s", "4.2 m/s", "18 m/s", "36 m/s"], answer: 0,
    hint: "Torricelli: v = √(2gh).",
    why: ["Benar: v = √(2 · 10 · 1.8) = √36 = 6 m/s.", "4.2 m/s lupa faktor 2, √(gh) = √18.", "18 m/s adalah g · h tanpa akar dan tanpa faktor 2.", "36 m/s adalah 2gh tanpa akar."] },
  { topic: FLUIDA_DINAMIS, level: "Hard", prompt: "Mengapa sayap pesawat menghasilkan gaya angkat?", options: ["Udara di atas sayap lebih cepat sehingga tekanannya lebih kecil daripada di bawah sayap", "Udara di bawah sayap lebih cepat sehingga tekanannya lebih kecil", "Tekanan di atas dan di bawah sama, tetapi massa jenis udaranya berbeda", "Berat pesawat berkurang ketika berada di udara"], answer: 0,
    hint: "Gaya angkat muncul dari selisih tekanan, dan tekanan berhubungan dengan kecepatan aliran.",
    why: ["Benar: bentuk sayap membuat aliran di atas lebih cepat, tekanan di atas lebih kecil, sehingga ada gaya neto ke atas.", "Jika udara di bawah lebih cepat, gaya neto justru mengarah ke bawah.", "Tekanan tidak sama; selisih tekananlah yang menghasilkan gaya angkat.", "Berat pesawat tidak berkurang, gaya angkatlah yang mengimbanginya."] },
  { topic: FLUIDA_DINAMIS, level: "Hard", prompt: "Ujung selang air diperkecil sehingga diameternya menjadi setengah semula, sementara debit tetap. Kecepatan air di ujung selang menjadi …", options: ["4 kali semula", "2 kali semula", "1/2 kali semula", "8 kali semula"], answer: 0,
    hint: "Luas penampang sebanding dengan kuadrat diameter. Debit Q = A · v tetap.",
    why: ["Benar: A ∝ d², sehingga luas menjadi ¼ dan v menjadi 4 kali.", "2 kali berlaku jika yang diperkecil adalah luas menjadi setengah, bukan diameter.", "1/2 kali membalik arah perubahan, penyempitan membuat aliran lebih cepat.", "8 kali memakai pangkat tiga pada diameter."] },
];

export const fluida = { topics, questions };