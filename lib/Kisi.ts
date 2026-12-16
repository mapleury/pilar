/**
 * TKA SMA/SMK 2026 outline (kisi-kisi) versus what Pilar teaches.
 * Official source: Perkaban 45/2025 (kerangka asesmen TKA SMA/MA dan SMK/MAK). Its element list:
 * Matematika wajib: Bilangan, Aljabar, Geometri dan Pengukuran, Trigonometri, Data dan Peluang.
 * Fisika: Kinematika, Dinamika, Fluida, Gelombang, Kalor dan Termodinamika, Kelistrikan.
 * Kimia: Kimia Dasar, Organik, Analitik, Fisik.
 * The item lists under each element have not been checked line by line against that document.
 */
import type { SubjectId } from "./data";

export interface TopicRef { subject: SubjectId; topic: number }
export interface ScopeItem {
  item: string;
  topics: TopicRef[]; // where Pilar teaches it; empty means not built yet
  partial?: boolean;  // taught, but not the whole item
  note?: string;
}
export interface KisiElement { id: string; course: "Matematika" | "Fisika" | "Kimia"; name: string; scope: ScopeItem[] }

const ref = (subject: SubjectId, topic: number): TopicRef => ({ subject, topic });
export const todo = (item: string): ScopeItem => ({ item, topics: [] });

export const kisi: KisiElement[] = [
  { id: "mat-bilangan", course: "Matematika", name: "Bilangan", scope: [
    { item: "Bilangan real", topics: [ref("algebra", 6)] }, { item: "Bilangan asli", topics: [ref("algebra", 6)] },
    { item: "Bilangan berpangkat", topics: [ref("algebra", 3)] },
    { item: "Pecahan", topics: [ref("algebra", 7)] },
  ] },
  { id: "mat-aljabar", course: "Matematika", name: "Aljabar", scope: [
    { item: "Persamaan linear", topics: [ref("algebra", 0), ref("algebra", 4)] },
    { item: "Pertidaksamaan linear", topics: [ref("algebra", 8)] },
    { item: "Fungsi", topics: [ref("algebra", 0), ref("algebra", 1)] },
    { item: "Barisan", topics: [ref("algebra", 5)] },
    { item: "Deret", topics: [ref("algebra", 5)] },
  ] },
  { id: "mat-geometri", course: "Matematika", name: "Geometri dan Pengukuran", scope: [
    { item: "Bangun datar", topics: [ref("geometry", 1), ref("geometry", 2), ref("geometry", 3)] },
    { item: "Bangun ruang", topics: [ref("geometry", 0)] },
    { item: "Jarak antar objek geometri", topics: [ref("geometry", 4)] },
  ] },
  { id: "mat-data", course: "Matematika", name: "Data dan Peluang", scope: [
    { item: "Penyajian data", topics: [ref("statistics", 0), ref("statistics", 3)], partial: true, note: "Diagram batang dan histogram ada; diagram lingkaran dan garis belum." },
    { item: "Ukuran pemusatan", topics: [ref("statistics", 0)] },
    { item: "Peluang", topics: [ref("statistics", 1)] },
    { item: "Kombinasi", topics: [ref("statistics", 4)] },
  ] },
  { id: "mat-trigonometri", course: "Matematika", name: "Trigonometri", scope: [
    { item: "Perbandingan sinus, kosinus, dan tangen", topics: [ref("trigonometry", 1), ref("trigonometry", 0)] },
  ] },

  { id: "fis-kinematika", course: "Fisika", name: "Kinematika", scope: [
    { item: "Gerak lurus", topics: [ref("physics", 0)] },
    { item: "Gerak parabola", topics: [ref("physics", 1)] },
    { item: "Gerak melingkar beraturan", topics: [ref("physics", 2)] },
    { item: "Pengukuran", topics: [ref("physics", 3)], note: "Disebut satu sumber sekunder (bisadanedu), belum terkonfirmasi di halaman resmi." },
  ] },
  { id: "fis-dinamika", course: "Fisika", name: "Dinamika", scope: [
    { item: "Hukum Newton", topics: [ref("physics", 4)] },
    { item: "Momentum", topics: [ref("physics", 5)] },
    { item: "Impuls", topics: [ref("physics", 5)] },
    { item: "Dinamika rotasi", topics: [ref("physics", 6)], note: "Belum dicek ke kisi-kisi resmi." },
  ] },
  { id: "fis-fluida", course: "Fisika", name: "Fluida", scope: [
    { item: "Hukum Pascal", topics: [ref("physics", 7)] },
    { item: "Hukum Archimedes", topics: [ref("physics", 7)] },
    { item: "Asas Bernoulli", topics: [ref("physics", 8)] },
  ] },
  { id: "fis-gelombang", course: "Fisika", name: "Gelombang", scope: [
    { item: "Gelombang mekanik", topics: [ref("physics", 9)] },
    { item: "Gelombang elektromagnetik", topics: [ref("physics", 10)] },
  ] },
  { id: "fis-kalor", course: "Fisika", name: "Kalor dan Termodinamika", scope: [
    { item: "Kalor dan Termodinamika", topics: [ref("physics", 11), ref("physics", 12), ref("physics", 13), ref("physics", 14)] },
  ] },
  { id: "fis-listrik", course: "Fisika", name: "Kelistrikan", scope: [
    { item: "Kelistrikan", topics: [ref("physics", 15), ref("physics", 16)] },
  ] },

  { id: "kim-dasar", course: "Kimia", name: "Kimia Dasar", scope: [
    { item: "Struktur atom", topics: [ref("chemistry", 0)] },
    { item: "Ikatan kimia", topics: [ref("chemistry", 1)] },
    { item: "Stoikiometri", topics: [ref("chemistry", 2)] },
  ] },
  { id: "kim-analitik", course: "Kimia", name: "Kimia Analitik", scope: [
    { item: "Larutan", topics: [ref("chemistry", 3)] },
    { item: "Asam-basa dan pH", topics: [ref("chemistry", 4)] },
    { item: "Koloid", topics: [ref("chemistry", 5)] },
  ] },
  { id: "kim-fisik", course: "Kimia", name: "Kimia Fisik", scope: [
    { item: "Energetika", topics: [ref("chemistry", 6)] },
    { item: "Dinamika reaksi", topics: [ref("chemistry", 7)] },
  ] },
  { id: "kim-organik", course: "Kimia", name: "Kimia Organik", scope: [
    { item: "Kimia organik", topics: [ref("chemistry", 8)] },
  ] },
];

export interface Coverage { course: KisiElement["course"]; taught: number; total: number; percent: number; missing: string[] }

/** How much of each course's outline has at least one Pilar topic. Partial items count as taught but are listed in `partial`. */
export function coverageByCourse(elements: KisiElement[] = kisi): Coverage[] {
  const courses = [...new Set(elements.map((e) => e.course))];
  return courses.map((course) => {
    const items = elements.filter((e) => e.course === course).flatMap((e) => e.scope);
    const taught = items.filter((i) => i.topics.length > 0).length;
    return { course, taught, total: items.length, percent: Math.round((taught / items.length) * 100), missing: items.filter((i) => i.topics.length === 0).map((i) => i.item) };
  });
}