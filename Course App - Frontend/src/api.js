import axios from "axios";
import { API_BASE_URL, COURSE_FIELD_LIMITS, COURSES_API_PATH } from "./config";

const client = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
  timeout: 15000,
});

export const courseService = {
  fetchCourses(params) {
    return client.get(COURSES_API_PATH, { params });
  },
  fetchCourseById(courseId) {
    return client.get(`${COURSES_API_PATH}/${courseId}`);
  },
  createCourse(payload) {
    return client.post(COURSES_API_PATH, payload);
  },
  updateCourse(courseId, payload) {
    return client.put(`${COURSES_API_PATH}/${courseId}`, payload);
  },
  deleteCourse(courseId) {
    return client.delete(`${COURSES_API_PATH}/${courseId}`);
  },
};

export function getErrorMessage(error) {
  const data = error?.response?.data;
  if (data?.details?.length) {
    return data.details.join(", ");
  }
  if (data?.message) {
    return data.message;
  }
  if (error?.message === "Network Error") {
    return "Cannot reach the server. Is the backend running on port 9090?";
  }
  return "Something went wrong. Please try again.";
}

export function formatDateTime(value) {
  if (!value) {
    return "—";
  }
  return new Date(value).toLocaleString();
}

export function validateCourseFields({ title, description }) {
  const errors = {};
  const trimmedTitle = title?.trim() ?? "";
  const trimmedDescription = description?.trim() ?? "";

  if (!trimmedTitle) {
    errors.title = "Title is required";
  } else if (trimmedTitle.length > COURSE_FIELD_LIMITS.TITLE_MAX) {
    errors.title = `Title must be at most ${COURSE_FIELD_LIMITS.TITLE_MAX} characters`;
  }

  if (!trimmedDescription) {
    errors.description = "Description is required";
  } else if (trimmedDescription.length < COURSE_FIELD_LIMITS.DESCRIPTION_MIN) {
    errors.description = `Description must be at least ${COURSE_FIELD_LIMITS.DESCRIPTION_MIN} characters`;
  }

  return errors;
}

export function hasValidationErrors(errors) {
  return Object.keys(errors).length > 0;
}
