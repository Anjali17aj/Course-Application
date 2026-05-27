import { useCallback, useEffect, useState } from "react";
import { courseService, getErrorMessage } from "../api";

const DEFAULT_PAGE_SIZE = 6;

export function useCourses(searchTerm, page) {
  const [courses, setCourses] = useState([]);
  const [totalPages, setTotalPages] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadCourses = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await courseService.fetchCourses({
        page,
        size: DEFAULT_PAGE_SIZE,
        title: searchTerm?.trim() || undefined,
      });
      setCourses(response.data.content ?? []);
      setTotalPages(response.data.totalPages ?? 0);
    } catch (err) {
      setError(getErrorMessage(err));
      setCourses([]);
      setTotalPages(0);
    } finally {
      setIsLoading(false);
    }
  }, [page, searchTerm]);

  useEffect(() => {
    loadCourses();
  }, [loadCourses]);

  const removeCourseLocally = useCallback((courseId) => {
    setCourses((prev) => prev.filter((course) => course.id !== courseId));
  }, []);

  return {
    courses,
    totalPages,
    isLoading,
    error,
    reload: loadCourses,
    removeCourseLocally,
  };
}
