/** Guided lab presets. Each one sets the same slider state the simulation already has; no physics lives here. */
export interface ExperimentPreset<P> {
  id: string;
  title: string;
  objective: string;
  targetParams: P; // exact slider values applied on click
  steps: string[]; // 2–3 short instructions
  expectedObservation: string; // revealed by "Cek hasil"
}

export interface NewtonParams { m: number; F: number; mu: number; t: number }
export const newtonPresets: ExperimentPreset<NewtonParams>[] = [
  { id: "newton-F", title: "Verifikasi ΣF = m·a: gaya ↔ percepatan", objective: "Buktikan percepatan sebanding dengan gaya pada massa tetap.",
    targetParams: { m: 4, F: 20, mu: 0, t: 0 },
    steps: ["Terapkan preset, balok mulai bergerak tanpa gesekan.", "Catat percepatan a (5 m/s²).", "Gandakan F menjadi 40 N dan bandingkan a."],
    expectedObservation: "a naik dari 5 menjadi 10 m/s². Gaya dua kali lipat membuat percepatan dua kali lipat, sesuai a = ΣF / m." },
  { id: "newton-m", title: "Verifikasi ΣF = m·a: massa ↔ percepatan", objective: "Buktikan percepatan berbanding terbalik dengan massa.",
    targetParams: { m: 2, F: 40, mu: 0, t: 0 },
    steps: ["Terapkan preset dan catat a (20 m/s²).", "Gandakan massa menjadi 4 kg.", "Bandingkan percepatan barunya."],
    expectedObservation: "a turun dari 20 menjadi 10 m/s². Massa dua kali lipat membuat percepatan separuhnya: benda lebih sulit dipercepat (inersia)." },
  { id: "newton-friction", title: "Gesekan statis dan kinetis", objective: "Temukan gaya minimum yang membuat balok mulai bergerak.",
    targetParams: { m: 5, F: 25, mu: 0.6, t: 0 },
    steps: ["Terapkan preset: balok 5 kg, μ = 0,6, F = 25 N.", "Perhatikan balok diam dan gesekan yang bekerja.", "Naikkan F menjadi 35 N."],
    expectedObservation: "Gesekan maksimum = μ·N = 0,6 × 50 = 30 N. Pada F = 25 N gesekan statis menahan balok (ΣF = 0). Pada F = 35 N balok bergerak dengan a = (35 − 30) / 5 = 1 m/s²." },
];

export interface MomentumParams { m1: number; v1: number; m2: number; v2: number; kind: "lenting" | "sebagian" | "tidak" }
export const momentumPresets: ExperimentPreset<MomentumParams>[] = [
  { id: "mom-elastic", title: "Tumbukan lenting, massa sama", objective: "Lihat kecepatan saling bertukar dan energi kinetik kekal.",
    targetParams: { m1: 3, v1: 6, m2: 3, v2: 0, kind: "lenting" },
    steps: ["Terapkan preset (tampilan Sebelum).", "Tekan Sesudah.", "Bandingkan momentum dan EK sebelum dan sesudah."],
    expectedObservation: "A berhenti dan B melaju 6 m/s: kecepatan bertukar. Momentum (18 kg·m/s) dan EK (54 J) sama sebelum dan sesudah." },
  { id: "mom-inelastic", title: "Tumbukan tidak lenting sama sekali", objective: "Lihat momentum kekal sementara energi kinetik berkurang.",
    targetParams: { m1: 2, v1: 6, m2: 4, v2: 0, kind: "tidak" },
    steps: ["Terapkan preset (tampilan Sebelum).", "Tekan Sesudah dan lihat kedua benda menyatu.", "Bandingkan momentum dan EK."],
    expectedObservation: "Kecepatan gabungan v′ = 12 / 6 = 2 m/s. Momentum tetap 12 kg·m/s, tetapi EK turun dari 36 J menjadi 12 J; 24 J berubah menjadi panas dan deformasi." },
];

export interface SeesawParams { mL: number; dL: number; mR: number; dR: number }
export const seesawPresets: ExperimentPreset<SeesawParams>[] = [
  { id: "see-balance", title: "Syarat seimbang: Στ = 0", objective: "Cari kondisi ketika torsi kiri sama dengan torsi kanan.",
    targetParams: { mL: 20, dL: 3, mR: 30, dR: 2 },
    steps: ["Terapkan preset.", "Bandingkan torsi kiri dan kanan di panel hasil.", "Geser jarak kanan sedikit dan amati miringnya."],
    expectedObservation: "20 × 3 = 30 × 2 = 60, jadi torsi sama dan papan seimbang. Benda lebih ringan seimbang dengan benda lebih berat jika letaknya lebih jauh dari tumpu." },
  { id: "see-arm", title: "Lengan lebih berpengaruh daripada massa", objective: "Lihat benda ringan di lengan panjang melawan benda berat di lengan pendek.",
    targetParams: { mL: 60, dL: 0.5, mR: 10, dR: 3 },
    steps: ["Terapkan preset.", "Bandingkan kedua torsi.", "Ubah dR menjadi 2 m dan lihat sisi mana yang menang."],
    expectedObservation: "60 × 0,5 = 10 × 3 = 30, seimbang. Pada dR = 2 m torsi kanan turun menjadi 20 sehingga sisi kiri (massa besar) turun." },
  { id: "see-unbalanced", title: "Papan tak seimbang lalu diseimbangkan", objective: "Gunakan Στ = 0 untuk menemukan jarak penyeimbang.",
    targetParams: { mL: 40, dL: 1, mR: 40, dR: 2 },
    steps: ["Terapkan preset: massa sama, jarak berbeda.", "Amati sisi yang turun.", "Tekan Seimbangkan dan cek hasilnya."],
    expectedObservation: "Sisi kanan turun karena torsinya dua kali lebih besar (80 vs 40). Seimbang saat dR = 40 × 1 / 40 = 1 m." },
];

export interface FluidStaticParams { rf: number; ro: number; h: number }
export const fluidStaticPresets: ExperimentPreset<FluidStaticParams>[] = [
  { id: "fs-float", title: "Archimedes: benda terapung", objective: "Buktikan gaya apung sama dengan berat saat terapung.",
    targetParams: { rf: 1000, ro: 600, h: 2 },
    steps: ["Terapkan preset.", "Bandingkan berat kubus dan gaya apung.", "Naikkan massa jenis kubus perlahan dan amati bagian tercelup."],
    expectedObservation: "60% kubus tercelup (600 / 1000). Gaya apung = berat = 120 N, sehingga resultan nol dan kubus diam mengapung." },
  { id: "fs-sink", title: "Archimedes: benda tenggelam", objective: "Lihat apa yang terjadi jika benda lebih rapat dari fluida.",
    targetParams: { rf: 1000, ro: 2500, h: 2 },
    steps: ["Terapkan preset.", "Bandingkan berat dan gaya apung.", "Turunkan massa jenis kubus sampai melayang."],
    expectedObservation: "Berat 500 N melebihi gaya apung maksimum 200 N, jadi kubus tenggelam. Kubus melayang saat massa jenisnya sama dengan fluida (1000 kg/m³)." },
  { id: "fs-pressure", title: "Tekanan hidrostatis ∝ kedalaman", objective: "Lihat tekanan naik linear terhadap kedalaman.",
    targetParams: { rf: 1000, ro: 600, h: 1 },
    steps: ["Terapkan preset dan catat tekanan (10 000 Pa).", "Geser kedalaman menjadi 3 m.", "Ganti fluida menjadi 1300 kg/m³."],
    expectedObservation: "Pada 3 m tekanan menjadi 30 000 Pa, tiga kali lipat. Fluida lebih rapat (1300) memberi tekanan lebih besar pada kedalaman yang sama: Pₕ = ρ·g·h." },
];

export interface FluidDynamicParams { r1: number; r2: number; v1: number }
export const fluidDynamicPresets: ExperimentPreset<FluidDynamicParams>[] = [
  { id: "fd-continuity", title: "Kontinuitas: pipa menyempit", objective: "Buktikan A₁v₁ = A₂v₂.",
    targetParams: { r1: 4, r2: 2, v1: 2 },
    steps: ["Terapkan preset.", "Catat v₂ di pipa sempit (8 m/s).", "Perkecil jari-jari sempit menjadi 1,5 cm."],
    expectedObservation: "Jari-jari separuh membuat luas ¼, sehingga v₂ = 4 × 2 = 8 m/s. Pada 1,5 cm laju naik lebih besar lagi; debit Q tetap." },
  { id: "fd-bernoulli", title: "Bernoulli: cepat berarti tekanan turun", objective: "Hubungkan kenaikan laju dengan penurunan tekanan.",
    targetParams: { r1: 4, r2: 2, v1: 1 },
    steps: ["Terapkan preset.", "Bandingkan tinggi kolom biru kiri dan kanan.", "Naikkan v₁ menjadi 2 m/s dan lihat selisih tekanan."],
    expectedObservation: "v₂ = 4 m/s dan P₁ − P₂ = ½ · 1000 · (16 − 1) = 7500 Pa: bagian cepat bertekanan lebih rendah. Pada v₁ = 2 m/s selisih menjadi 30 000 Pa." },
];

export interface ElectricStaticParams { q1: number; q2: number; rc: number }
export const electricStaticPresets: ExperimentPreset<ElectricStaticParams>[] = [
  { id: "es-coulomb", title: "Hukum Coulomb: gaya ∝ 1/r²", objective: "Lihat gaya turun menjadi seperempat saat jarak digandakan.",
    targetParams: { q1: 4, q2: 9, rc: 20 },
    steps: ["Terapkan preset dan catat gaya (8,1 N).", "Gandakan jarak menjadi 40 cm.", "Bandingkan gaya barunya."],
    expectedObservation: "Gaya turun menjadi 2,025 N, tepat ¼ dari semula. Jarak dua kali lipat membuat gaya 1/2² = ¼." },
  { id: "es-sign", title: "Muatan sejenis dan berlawanan", objective: "Bedakan tarik-menarik dan tolak-menolak.",
    targetParams: { q1: 5, q2: -5, rc: 30 },
    steps: ["Terapkan preset dan lihat jenis gaya.", "Ubah q₂ menjadi +5 μC.", "Bandingkan arah panah dan besar gaya."],
    expectedObservation: "Beda tanda: tarik-menarik dengan |F| = 2,5 N. Sama tanda: tolak-menolak dengan besar gaya sama (2,5 N); hanya arahnya yang berbalik." },
];

export interface CircuitParams { mode: "seri" | "paralel"; V: number; R1: number; R2: number }
export const circuitPresets: ExperimentPreset<CircuitParams>[] = [
  { id: "ci-series", title: "Rangkaian seri: arus sama", objective: "Buktikan arus sama dan tegangan terbagi sebanding hambatan.",
    targetParams: { mode: "seri", V: 12, R1: 4, R2: 12 },
    steps: ["Terapkan preset.", "Bandingkan arus R₁ dan R₂.", "Jumlahkan tegangan keduanya."],
    expectedObservation: "R total 16 Ω, I = 0,75 A di kedua resistor. V₁ = 3 V dan V₂ = 9 V, jumlahnya 12 V. Hambatan lebih besar mendapat tegangan lebih besar." },
  { id: "ci-parallel", title: "Rangkaian paralel: tegangan sama", objective: "Buktikan tegangan sama dan arus terbagi.",
    targetParams: { mode: "paralel", V: 12, R1: 4, R2: 12 },
    steps: ["Terapkan preset.", "Bandingkan tegangan R₁ dan R₂.", "Jumlahkan arus kedua cabang."],
    expectedObservation: "Kedua resistor mendapat 12 V. I₁ = 3 A dan I₂ = 1 A, total 4 A. R total = 3 Ω, lebih kecil dari R terkecil (4 Ω)." },
  { id: "ci-power", title: "Siapa yang lebih terang?", objective: "Lihat daya bergantung pada susunan rangkaian.",
    targetParams: { mode: "seri", V: 12, R1: 2, R2: 18 },
    steps: ["Terapkan preset (seri) dan lihat resistor terang.", "Ganti ke Paralel.", "Bandingkan daya R₁ dan R₂ lagi."],
    expectedObservation: "Seri: arus 0,6 A sama, P = I²R, jadi R₂ (6,48 W) lebih terang dari R₁ (0,72 W). Paralel: tegangan sama, P = V²/R, jadi R₁ (72 W) jauh lebih terang dari R₂ (8 W). Urutannya terbalik." },
];
