export const API_BASE_URL = "http://localhost:9090";
export const COURSES_API_PATH = "/api/courses";

export const ROUTES = {
  HOME: "/",
  COURSES: "/view-courses",
  ADD_COURSE: "/add-course",
  EDIT_COURSE: "/edit-course/:id",
  ABOUT: "/about",
  CONTACT: "/contact",
};

export const NAV_ITEMS = [
  { label: "Home", path: ROUTES.HOME },
  { label: "View courses", path: ROUTES.COURSES },
  { label: "Add course", path: ROUTES.ADD_COURSE },
  { label: "About", path: ROUTES.ABOUT },
  { label: "Contact", path: ROUTES.CONTACT },
];

export function courseEditPath(courseId) {
  return `/edit-course/${courseId}`;
}

export const COURSE_FIELD_LIMITS = {
  TITLE_MAX: 255,
  DESCRIPTION_MIN: 10,
};

export const EMPTY_COURSE_FORM = {
  title: "",
  description: "",
};
