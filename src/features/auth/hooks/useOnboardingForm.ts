"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import type {
  DifficultyLevel,
  GradeOption,
  OnboardingProfile,
  TargetSubject,
} from "../../../types/auth";
import { validateRequired } from "../../../utils/validation";

interface UseOnboardingFormOptions {
  onComplete: (profile: OnboardingProfile) => Promise<string | null>;
}

export function useOnboardingForm({ onComplete }: UseOnboardingFormOptions) {
  const [school, setSchool] = useState("");
  const [grade, setGrade] = useState<GradeOption>("12/SMK");
  const [targets, setTargets] = useState<TargetSubject[]>(["TKA", "Matematika"]);
  const [difficulty, setDifficulty] = useState<DifficultyLevel>("Menengah");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const toggleTarget = (subject: TargetSubject) => {
    setTargets((prev) => {
      if (prev.includes(subject)) {
        return prev.length > 1 ? prev.filter((item) => item !== subject) : prev;
      }
      return [...prev, subject];
    });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const schoolError = validateRequired(school, "Asal sekolah");
    if (schoolError) {
      setError(schoolError);
      return;
    }
    setIsSubmitting(true);
    setError(null);
    const submitError = await onComplete({
      school: school.trim(),
      grade,
      targets,
      difficulty,
    });
    setIsSubmitting(false);
    if (submitError) setError(submitError);
  };

  return {
    school,
    grade,
    targets,
    difficulty,
    error,
    isSubmitting,
    setSchool,
    setGrade,
    toggleTarget,
    setDifficulty,
    handleSubmit,
  };
}
