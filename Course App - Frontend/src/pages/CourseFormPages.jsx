import React, { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ROUTES, EMPTY_COURSE_FORM } from "../config";
import { courseService, getErrorMessage } from "../api";
import { useCourseForm } from "../hooks/useCourseForm";
import { useDocumentTitle } from "../hooks/misc";
import { useSnackbar } from "../SnackbarContext";
import { AnimatedPage, CourseFormSkeleton, PageHeader } from "../components/shared";
import CourseForm from "../components/CourseForm";

export function AddCoursePage() {
  useDocumentTitle("Add course | Course App");
  const { showMessage } = useSnackbar();
  const {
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
  } = useCourseForm(EMPTY_COURSE_FORM);

  const handleSubmit = useCallback(
    async (event) => {
      event.preventDefault();
      if (!validateAll()) {
        return;
      }
      setIsSubmitting(true);
      try {
        await courseService.createCourse(getPayload());
        showMessage("Course added successfully", "success");
        resetForm(EMPTY_COURSE_FORM);
      } catch (err) {
        showMessage(getErrorMessage(err), "error");
      } finally {
        setIsSubmitting(false);
      }
    },
    [getPayload, resetForm, setIsSubmitting, showMessage, validateAll]
  );

  const handleClear = useCallback(() => {
    resetForm(EMPTY_COURSE_FORM);
  }, [resetForm]);

  return (
    <AnimatedPage>
      <PageHeader
        badge="Create"
        title="Add new course"
        subtitle="Title and description are required. The course ID is generated automatically."
      />
      <CourseForm
        values={values}
        touched={touched}
        errors={errors}
        isSubmitting={isSubmitting}
        submitLabel="Add course"
        onSubmit={handleSubmit}
        onFieldChange={handleChange}
        onFieldBlur={handleBlur}
        onClear={handleClear}
      />
    </AnimatedPage>
  );
}

export function EditCoursePage() {
  useDocumentTitle("Edit course | Course App");
  const { id } = useParams();
  const navigate = useNavigate();
  const { showMessage } = useSnackbar();
  const [isLoading, setIsLoading] = useState(true);
  const {
    values,
    touched,
    errors,
    isSubmitting,
    setIsSubmitting,
    handleChange,
    handleBlur,
    validateAll,
    getPayload,
    setValues,
  } = useCourseForm(EMPTY_COURSE_FORM);

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    courseService
      .fetchCourseById(id)
      .then((response) => {
        if (!cancelled) {
          setValues({
            title: response.data.title ?? "",
            description: response.data.description ?? "",
          });
        }
      })
      .catch((err) => {
        if (!cancelled) {
          showMessage(getErrorMessage(err), "error");
          navigate(ROUTES.COURSES);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setIsLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [id, navigate, setValues, showMessage]);

  const handleSubmit = useCallback(
    async (event) => {
      event.preventDefault();
      if (!validateAll()) {
        return;
      }
      setIsSubmitting(true);
      try {
        await courseService.updateCourse(id, getPayload());
        showMessage("Course updated successfully", "success");
        navigate(ROUTES.COURSES);
      } catch (err) {
        showMessage(getErrorMessage(err), "error");
      } finally {
        setIsSubmitting(false);
      }
    },
    [getPayload, id, navigate, setIsSubmitting, showMessage, validateAll]
  );

  const handleCancel = useCallback(() => {
    navigate(ROUTES.COURSES);
  }, [navigate]);

  if (isLoading) {
    return <CourseFormSkeleton />;
  }

  return (
    <AnimatedPage>
      <PageHeader
        badge="Update"
        title="Edit course"
        subtitle="Update the title or description, then save your changes."
      />
      <CourseForm
        values={values}
        touched={touched}
        errors={errors}
        isSubmitting={isSubmitting}
        submitLabel="Save changes"
        showCancel
        onSubmit={handleSubmit}
        onFieldChange={handleChange}
        onFieldBlur={handleBlur}
        onCancel={handleCancel}
      />
    </AnimatedPage>
  );
}
