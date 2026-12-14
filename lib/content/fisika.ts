import { dinamika } from "./dinamika";
import { fluida } from "./fluida";
import { gelombang } from "./gelombang";
import { kalor } from "./kalor";
import { kelistrikan } from "./kelistrikan";
import { kinematika } from "./kinematika";
import { pengukuran } from "./pengukuran";

/**
 * Seluruh materi Fisika TKA, digabung menurut urutan indeks topik.
 * Urutan ini harus sama dengan indeks yang dipakai tiap file bab dan oleh lib/Kisi.ts:
 *  0-2 kinematika, 3 pengukuran, 4-6 dinamika, 7-8 fluida, 9-10 gelombang, 11-14 kalor dan termodinamika, 15-16 kelistrikan.
 */
const parts = [kinematika, pengukuran, dinamika, fluida, gelombang, kalor, kelistrikan];
export const fisika = {
  topics: parts.flatMap((p) => p.topics),
  questions: parts.flatMap((p) => p.questions),
};