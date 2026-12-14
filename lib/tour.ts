export type TourId = "home" | "learn";
/** `target` matches a `data-tour` attribute. Without one, the step is shown without a highlight. */
export interface TourStep { target?: string; title: string; text: string }

export const tourSteps: Record<TourId, TourStep[]> = {
  home: [
    { target: "subjects", title: "1. Pilih materi", text: "Geser kartu dan pilih materi yang ingin kamu pelajari." },
    { target: "topics", title: "2. Pilih topik", text: "Setiap topik punya model 3D sendiri. Klik satu untuk melihat pratinjaunya." },
    { target: "start", title: "3. Mulai belajar", text: "Pilih Belajar Bertahap untuk materi kecil-kecil yang diselingi titik cek." },
  ],
  learn: [
    { title: "Baca per bagian", text: "Materi dibagi menjadi bagian pendek. Pakai pilihan topik di atas untuk berpindah." },
    { title: "Putar modelnya", text: "Seret model 3D untuk memutar, lalu geser slider dan lihat angkanya berubah." },
    { title: "Uji dirimu", text: "Setelah membaca, kerjakan kuis untuk melihat bagian mana yang masih perlu diulang." },
  ],
};

const KEY = "pilar:tour:v1";

export function parseSeen(raw: string | null): TourId[] {
  try {
    const v: unknown = JSON.parse(raw ?? "[]");
    return Array.isArray(v) ? v.filter((x): x is TourId => x === "home" || x === "learn") : [];
  } catch {
    return [];
  }
}
export const hasSeen = (id: TourId) => { try { return parseSeen(window.localStorage.getItem(KEY)).includes(id); } catch { return false; } };
export const markSeen = (id: TourId) => {
  try { window.localStorage.setItem(KEY, JSON.stringify([...new Set([...parseSeen(window.localStorage.getItem(KEY)), id])])); } catch { /* storage unavailable */ }
};