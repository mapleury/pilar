import type { Level, Question, SubjectId } from "../data";

/** Extra multiple-answer and per-statement questions, so every subject has all three TKA types. */
type Opt = [text: string, correct: boolean, why: string];

const multi = (topic: number, level: Level, prompt: string, hint: string, opts: Opt[]): Question => ({
  type: "multi", topic, level, prompt, hint,
  options: opts.map((o) => o[0]),
  answers: opts.flatMap((o, i) => (o[1] ? [i] : [])),
  why: opts.map((o) => `${o[1] ? "Benar" : "Salah"}: ${o[2]}`),
});

const statements = (topic: number, level: Level, prompt: string, hint: string, rows: Opt[]): Question => ({
  type: "statements", topic, level, prompt, hint,
  statements: rows.map(([text, correct, why]) => ({ text, correct, why })),
});

export const variasi: Record<SubjectId, Question[]> = {
  geometry: [
    multi(0, "Easy", "Sebuah kubus memiliki rusuk 4 cm. Manakah yang benar?", "Gunakan s³, 6s², dan s√3.", [
      ["Volume 64 cm³", true, "4³ = 64."], ["Luas permukaan 96 cm²", true, "6 × 4² = 96."],
      ["Diagonal ruang 4√3 cm", true, "s√3."], ["Diagonal sisi 4√3 cm", false, "Diagonal sisi adalah s√2 = 4√2."]]),
    statements(1, "Medium", "Lingkaran berjari-jari 7 cm (π = 22/7).", "K = 2πr dan L = πr².", [
      ["Kelilingnya 44 cm.", true, "2 × 22/7 × 7 = 44."], ["Luasnya 154 cm².", true, "22/7 × 49 = 154."],
      ["Jika jari-jari digandakan, luasnya menjadi dua kali.", false, "Luas sebanding dengan r², jadi empat kali."]]),
  ],
  algebra: [
    multi(1, "Medium", "Untuk f(x) = x² − 4x + 3, manakah yang benar?", "Faktorkan, lalu cari sumbu simetri.", [
      ["Akarnya x = 1 dan x = 3", true, "(x − 1)(x − 3) = 0."], ["Titik puncaknya (2, −1)", true, "x = 2 dan f(2) = −1."],
      ["Memotong sumbu y di (0, 3)", true, "f(0) = 3."], ["Grafiknya terbuka ke bawah", false, "Koefisien x² positif."]]),
    statements(8, "Easy", "Perhatikan pertidaksamaan −2x > 6.", "Membagi dengan bilangan negatif membalik tanda.", [
      ["Penyelesaiannya x < −3.", true, "Tanda dibalik saat dibagi −2."], ["x = −3 adalah penyelesaian.", false, "6 > 6 salah."],
      ["x = −5 adalah penyelesaian.", true, "10 > 6."]]),
  ],
  trigonometry: [
    multi(1, "Medium", "Sudut θ lancip dengan sin θ = 3/5. Manakah yang benar?", "Gambar segitiga 3-4-5.", [
      ["cos θ = 4/5", true, "Sisi samping 4."], ["tan θ = 3/4", true, "Depan dibagi samping."],
      ["sin² θ + cos² θ = 1", true, "Identitas Pythagoras."], ["tan θ = 4/3", false, "Itu samping dibagi depan."]]),
    statements(0, "Easy", "Tentukan nilai sudut istimewa berikut.", "Ingat segitiga 30-60-90 dan 45-45-90.", [
      ["sin 30° = 1/2", true, "Sisi depan setengah sisi miring."], ["cos 60° = √3/2", false, "cos 60° = 1/2."],
      ["tan 45° = 1", true, "Kedua sisi siku sama panjang."]]),
  ],
  statistics: [
    multi(0, "Easy", "Data: 2, 3, 3, 4, 8. Manakah yang benar?", "Hitung rata-rata, median, modus, jangkauan.", [
      ["Rata-rata 4", true, "20 ÷ 5 = 4."], ["Median 3", true, "Nilai tengah."],
      ["Modus 3", true, "Paling sering muncul."], ["Jangkauan 8", false, "8 − 2 = 6."]]),
  ],
  physics: [
    statements(4, "Easy", "Perhatikan hukum Newton berikut.", "Bedakan resultan gaya nol dan pasangan aksi-reaksi.", [
      ["Benda dengan resultan gaya nol dapat bergerak dengan kecepatan tetap.", true, "Hukum I Newton."],
      ["Gaya aksi dan reaksi bekerja pada benda yang sama.", false, "Keduanya bekerja pada benda berbeda."],
      ["Untuk gaya tetap, massa lebih besar menghasilkan percepatan lebih kecil.", true, "a = F/m."]]),
    multi(16, "Medium", "Dua resistor 6 Ω dipasang pada sumber 12 V ideal. Manakah yang benar?", "Seri dijumlah, paralel lewat kebalikan.", [
      ["Seri: hambatan total 12 Ω", true, "6 + 6."], ["Paralel: hambatan total 3 Ω", true, "1/R = 1/6 + 1/6."],
      ["Seri: arus total 1 A", true, "12 V ÷ 12 Ω."], ["Paralel: arus total 2 A", false, "12 V ÷ 3 Ω = 4 A."]]),
  ],
  chemistry: [
    multi(0, "Easy", "Atom natrium ²³₁₁Na netral. Manakah yang benar?", "Nomor atom = proton, nomor massa = proton + neutron.", [
      ["Jumlah proton 11", true, "Nomor atom 11."], ["Jumlah neutron 12", true, "23 − 11."],
      ["Elektron valensinya 1", true, "Konfigurasi 2, 8, 1."], ["Jumlah elektron 23", false, "Atom netral punya 11 elektron."]]),
    statements(4, "Medium", "Larutan HCl 0,01 M pada 25 °C.", "HCl asam kuat, terionisasi sempurna.", [
      ["pH larutan 2.", true, "−log 0,01 = 2."], ["Larutan memerahkan lakmus biru.", true, "Larutan bersifat asam."],
      ["Pengenceran 10 kali membuat pH menjadi 1.", false, "Pengenceran menaikkan pH menjadi 3."]]),
  ],
};
