"use client";

import { useState } from "react";
import type { FormEvent } from "react";

interface UseAuthFormOptions<TValues> {
  initialValues: TValues;
  validate: (values: TValues) => Partial<Record<keyof TValues, string>>;
  onSubmit: (values: TValues) => Promise<string | null>;
}

export function useAuthForm<TValues extends Record<string, string | boolean>>({
  initialValues,
  validate,
  onSubmit,
}: UseAuthFormOptions<TValues>) {
  const [values, setValues] = useState<TValues>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof TValues, string>>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const setField = <K extends keyof TValues>(field: K, value: TValues[K]) => {
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);
    if (errors[field]) {
      const nextErrors = validate(nextValues);
      setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
    }
    if (formError) setFormError(null);
  };

  const handleBlur = <K extends keyof TValues>(field: K) => {
    const fieldErrors = validate(values);
    setErrors((prev) => ({ ...prev, [field]: fieldErrors[field] }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setIsSubmitting(true);
    setFormError(null);
    const submitError = await onSubmit(values);
    setIsSubmitting(false);
    if (submitError) setFormError(submitError);
  };

  return {
    values,
    errors,
    formError,
    isSubmitting,
    setField,
    handleBlur,
    handleSubmit,
  };
}
