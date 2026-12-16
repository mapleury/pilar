import type { Question } from "./data";

/**
 * What the student picked, always by ORIGINAL index (display order is shuffled).
 * single / multi: chosen option indexes. statements: one verdict per statement, null = not answered.
 */
export type Response = number[] | (boolean | null)[];

/** One answered question. This is the record to build analytics on. */
export interface AnswerRecord {
  id: string;
  type: QuestionType;
  response: Response;
  correct: boolean;
  hinted: boolean;
  at: number; // epoch milliseconds
}

export type QuestionType = "single" | "multi" | "statements";
export const typeOf = (q: Question): QuestionType => q.type ?? "single";

export const typeLabel: Record<QuestionType, string> = {
  single: "Pilih satu jawaban",
  multi: "Pilih semua jawaban yang benar",
  statements: "Tentukan setiap pernyataan",
};

export const statementLabels = (q: Question): [string, string] => (q.type === "statements" && q.labels) || ["Benar", "Salah"];

/** Stable while the topic and prompt stay the same. Editing a prompt gives the question a new id. */
export function questionId(q: Question): string {
  let h = 5381;
  for (const c of `${q.topic}|${q.prompt}`) h = ((h * 33) ^ c.charCodeAt(0)) >>> 0;
  return h.toString(36);
}

export function isComplete(q: Question, r: Response): boolean {
  if (q.type === "statements") return q.statements.every((_, i) => typeof r[i] === "boolean");
  return r.length > 0;
}

/** All or nothing: every part must be right. */
export function isCorrect(q: Question, r: Response): boolean {
  if (q.type === "statements") return q.statements.every((s, i) => r[i] === s.correct);
  const key = q.type === "multi" ? q.answers : [q.answer];
  return r.length === key.length && key.every((k) => (r as number[]).includes(k));
}

export function answerText(q: Question): string {
  if (q.type === "statements") {
    const [yes, no] = statementLabels(q);
    return q.statements.map((s) => `${s.text} → ${s.correct ? yes : no}`).join("\n");
  }
  return (q.type === "multi" ? q.answers : [q.answer]).map((i) => q.options[i]).join("\n");
}

export function explanationText(q: Question): string {
  const whys = q.type === "statements" ? q.statements.map((s) => s.why) : (q.type === "multi" ? q.answers : [q.answer]).map((i) => q.why[i]);
  return whys.map((w) => w.replace(/^Benar:\s*/, "")).join("\n");
}

/** Content problems in one question; empty means valid. */
export function questionErrors(q: Question): string[] {
  const errors: string[] = [];
  const need = (ok: boolean, message: string) => { if (!ok) errors.push(message); };
  if (q.type === "statements") {
    need(q.statements.length >= 2, "needs at least 2 statements");
    need(new Set(q.statements.map((s) => s.text)).size === q.statements.length, "duplicate statements");
    need(q.statements.every((s) => s.text && s.why), "every statement needs text and why");
    return errors;
  }
  need(q.options.length >= 4, "needs at least 4 options");
  need(q.why.length === q.options.length, "one why per option");
  need(new Set(q.options).size === q.options.length, "duplicate options");
  const key = q.type === "multi" ? q.answers : [q.answer];
  need(key.every((i) => Number.isInteger(i) && i >= 0 && i < q.options.length), "answer index out of range");
  need(new Set(key).size === key.length, "duplicate answer index");
  if (q.type === "multi") need(key.length >= 2 && key.length < q.options.length, "multi needs 2+ correct and 1+ wrong");
  need(key.every((i) => q.why[i]?.startsWith("Benar")), "correct option explanations start with 'Benar'");
  return errors;
}
