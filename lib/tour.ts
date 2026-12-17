export type TourId = "home" | "learn";
/** `target` matches a `data-tour` attribute. Without one, the step is shown without a highlight. */
export interface TourStep { target?: string; title: string; text: string }

export const tourSteps: Record<TourId, TourStep[]> = {
  home: [
    { target: "tka", title: "Hitung mundur TKA", text: "Sisa hari menuju TKA. Atur tanggalnya di Pengaturan." },
    { target: "subjects", title: "Pilih pelajaran", text: "Matematika, Fisika, atau Kimia. Arahkan kursor untuk melihat rincian progres." },
    { target: "practice", title: "Latihan", text: "Kerjakan kuis dan pilih tingkat kesulitannya di setiap kuis." },
    { target: "nav", title: "Menu", text: "Semua halaman Pilar ada di sini." },
  ],
  learn: [
    { target: "lesson-nav", title: "Pindah topik", text: "Pilih topik yang ingin dibaca." },
    { target: "model", title: "Putar modelnya", text: "Seret model 3D untuk memutar, lalu geser slider." },
    { target: "quiz", title: "Uji dirimu", text: "Kerjakan kuis untuk melihat bagian yang perlu diulang." },
  ],
};

const KEY = "pilar:tour:v2";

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