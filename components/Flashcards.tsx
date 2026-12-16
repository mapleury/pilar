"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import type { Flashcard } from "@/lib/learn";
import { MathLines } from "./MathText";

/** Flip cards for recall. Each card must be flipped once before moving on. */
export function Flashcards({ cards, doneLabel, onDone }: { cards: Flashcard[]; doneLabel: string; onDone: () => void }) {
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const isLast = i === cards.length - 1;
  const next = () => { if (isLast) return onDone(); setI(i + 1); setFlipped(false); };

  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-wider text-muted">Kartu ingatan · {i + 1} dari {cards.length}</p>
      <div className="mt-3 [perspective:1000px]">
        <motion.button
          key={i}
          onClick={() => setFlipped((f) => !f)}
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.5 }}
          style={{ transformStyle: "preserve-3d" }}
          className="relative h-64 w-full text-left"
          aria-label={flipped ? "Lihat pertanyaan" : "Lihat jawaban"}
        >
          <div className="absolute inset-0 overflow-auto rounded-3xl border border-line bg-white p-6 [backface-visibility:hidden]">
            <p className="text-xs font-medium uppercase tracking-wider text-accent">Pertanyaan</p>
            <p className="mt-3 text-lg font-medium leading-snug">{cards[i].front}</p>
            <p className="mt-4 text-xs text-muted">Ketuk kartu untuk melihat jawaban</p>
          </div>
          <div className="absolute inset-0 overflow-auto rounded-3xl bg-accent p-6 text-white [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <p className="text-xs font-medium uppercase tracking-wider text-white/70">Jawaban</p>
            {cards[i].math ? <MathLines className="mt-3 rounded-2xl bg-white/15 p-3 [&_li]:text-white" lines={cards[i].answer.split("\n")} /> : <p className="mt-3 whitespace-pre-line text-lg font-semibold">{cards[i].answer}</p>}
            <p className="mt-3 text-sm leading-relaxed text-white/90"><span className="whitespace-pre-line">{cards[i].explanation}</span></p>
          </div>
        </motion.button>
      </div>
      <button onClick={next} disabled={!flipped} className="btn-primary mt-5 rounded-full px-6 py-2.5 text-sm font-medium disabled:opacity-40">
        {isLast ? doneLabel : "Kartu berikutnya"}
      </button>
    </div>
  );
}