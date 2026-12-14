"use client";

import type { SubjectId } from "@/lib/data";
import { subjectUi } from "../subjectRegistry";

export function SubjectViz({ subject, topic }: { subject: SubjectId; topic: number }) {
  const { Viz } = subjectUi[subject];
  return <Viz key={`${subject}-${topic}`} topic={topic} />;
}