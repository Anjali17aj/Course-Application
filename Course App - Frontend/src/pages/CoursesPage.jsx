import React, { useCallback, useState } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import {
  Alert,
  Box,
  Button,
  Chip,
  Grid,
  InputAdornment,
  Pagination,
  Stack,
  TextField,
  alpha,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";
import LibraryBooksIcon from "@mui/icons-material/LibraryBooks";
import { ROUTES } from "../config";
import { courseService, getErrorMessage } from "../api";
import { useDebounce, useDocumentTitle } from "../hooks/misc";
import { useCourses } from "../hooks/useCourses";
import { useSnackbar } from "../SnackbarContext";
import {
  AnimatedPage,
  CourseListSkeleton,
  EmptyState,
  PageHeader,
} from "../components/shared";
import CourseCard from "../components/CourseCard";
import { brand } from "../theme";

export default function CoursesPage() {
  useDocumentTitle("Courses | Course App");
  const navigate = useNavigate();
  const { showMessage } = useSnackbar();
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const debouncedSearch = useDebounce(search, 300);

  const { courses, totalPages, isLoading, error, reload, removeCourseLocally } =
    useCourses(debouncedSearch, page);

  const handleSearchChange = useCallback((event) => {
    setSearch(event.target.value);
    setPage(0);
  }, []);

  const handleDelete = useCallback(
    async (courseId) => {
      try {
        await courseService.deleteCourse(courseId);
        removeCourseLocally(courseId);
        showMessage("Course deleted successfully", "success");
      } catch (err) {
        showMessage(getErrorMessage(err), "error");
        throw err;
      }
    },
    [removeCourseLocally, showMessage]
  );

  return (
    <AnimatedPage>
      <Box>
        <PageHeader
          badge="Catalog"
          title="All courses"
          subtitle="Search, edit, or remove courses from your catalog."
          action={
            <Button
              component={RouterLink}
              to={ROUTES.ADD_COURSE}
              variant="contained"
              size="large"
              startIcon={<AddIcon />}
              sx={{ alignSelf: { xs: "stretch", sm: "center" }, px: 3 }}
            >
              Add course
            </Button>
          }
        />

        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            gap: 2,
            alignItems: { sm: "center" },
            mb: 3,
          }}
        >
          <TextField
            fullWidth
            placeholder="Search by title…"
            value={search}
            onChange={handleSearchChange}
            sx={{ maxWidth: { sm: 480 } }}
            inputProps={{ "aria-label": "Search courses by title" }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon color="primary" aria-hidden />
                </InputAdornment>
              ),
            }}
          />
          {!isLoading && courses.length > 0 && (
            <Chip
              icon={<LibraryBooksIcon />}
              label={`${courses.length} on this page`}
              sx={{
                bgcolor: alpha(brand.primary, 0.08),
                color: "primary.main",
                fontWeight: 600,
                alignSelf: { xs: "flex-start", sm: "center" },
              }}
            />
          )}
        </Box>

        {error && (
          <Alert
            severity="error"
            sx={{ mb: 3, borderRadius: 2 }}
            role="alert"
            action={
              <Button color="inherit" size="small" onClick={reload}>
                Retry
              </Button>
            }
          >
            {error}
          </Alert>
        )}

        {isLoading ? (
          <CourseListSkeleton />
        ) : courses.length > 0 ? (
          <>
            <Grid container spacing={3}>
              {courses.map((course) => (
                <Grid item xs={12} sm={6} lg={4} key={course.id}>
                  <CourseCard course={course} onDelete={handleDelete} />
                </Grid>
              ))}
            </Grid>
            {totalPages > 1 && (
              <Stack alignItems="center" sx={{ mt: 5 }}>
                <Pagination
                  count={totalPages}
                  page={page + 1}
                  onChange={(_, value) => setPage(value - 1)}
                  color="primary"
                  shape="rounded"
                  aria-label="Course list pagination"
                />
              </Stack>
            )}
          </>
        ) : (
          <EmptyState
            title="No courses found"
            description={
              debouncedSearch.trim()
                ? "Try a different search term or add a new course."
                : "Get started by adding your first course to the catalog."
            }
            actionLabel="Add your first course"
            onAction={() => navigate(ROUTES.ADD_COURSE)}
          />
        )}
      </Box>
    </AnimatedPage>
  );
}
