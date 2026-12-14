import { subjects, type SubjectId } from "./data";

/** The topic each subject starts on. Derived from the data, so a new subject needs no change here. */
export const firstTopics = (): Record<SubjectId, number> =>
  Object.fromEntries(subjects.map((s) => [s.id, 0])) as Record<SubjectId, number>;