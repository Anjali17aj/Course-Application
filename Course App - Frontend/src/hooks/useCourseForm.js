import { useCallback, useState } from "react";
import { EMPTY_COURSE_FORM } from "../config";
import {
  hasValidationErrors,
  validateCourseFields,
} from "../api";

const INITIAL_TOUCHED = { title: false, description: false };

export function useCourseForm(initialValues = EMPTY_COURSE_FORM) {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState(INITIAL_TOUCHED);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = useCallback((field) => (event) => {
    const nextValue = event.target.value;
    setValues((prev) => {
      const next = { ...prev, [field]: nextValue };
      setErrors(validateCourseFields(next));
      return next;
    });
  }, []);

  const handleBlur = useCallback((field) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setValues((current) => {
      setErrors(validateCourseFields(current));
      return current;
    });
  }, []);

  const resetForm = useCallback((nextValues = EMPTY_COURSE_FORM) => {
    setValues(nextValues);
    setTouched(INITIAL_TOUCHED);
    setErrors({});
    setIsSubmitting(false);
  }, []);

  const validateAll = useCallback(() => {
    const nextErrors = validateCourseFields(values);
    setErrors(nextErrors);
    setTouched({ title: true, description: true });
    return !hasValidationErrors(nextErrors);
  }, [values]);

  const getPayload = useCallback(
    () => ({
      title: values.title.trim(),
      description: values.description.trim(),
    }),
    [values]
  );

  return {
    values,
    touched,
    errors,
    isSubmitting,
    setIsSubmitting,
    handleChange,
    handleBlur,
    resetForm,
    validateAll,
    getPayload,
    setValues,
  };
}
