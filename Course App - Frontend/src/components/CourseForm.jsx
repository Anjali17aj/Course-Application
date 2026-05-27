import React from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Stack,
  TextField,
  Typography,
  alpha,
} from "@mui/material";
import SaveIcon from "@mui/icons-material/Save";
import ClearIcon from "@mui/icons-material/Clear";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import EditNoteIcon from "@mui/icons-material/EditNote";
import { gradients, brand } from "../theme";

export default function CourseForm({
  values,
  touched,
  errors,
  isSubmitting,
  submitLabel,
  showCancel = false,
  onCancel,
  onClear,
  onSubmit,
  onFieldChange,
  onFieldBlur,
}) {
  const showError = (field) => Boolean(touched[field] && errors[field]);

  return (
    <Card
      sx={{
        maxWidth: 640,
        mx: "auto",
        overflow: "hidden",
        boxShadow: "0 8px 32px rgba(15, 23, 42, 0.1)",
      }}
    >
      <Box sx={{ height: 4, background: gradients.cardAccent }} />
      <CardContent sx={{ p: { xs: 3, md: 4 } }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            mb: 3,
            p: 2,
            borderRadius: 2,
            bgcolor: alpha(brand.primary, 0.04),
          }}
        >
          <EditNoteIcon color="primary" />
          <Typography variant="body2" color="text.secondary">
            Fill in the details below. All fields are required.
          </Typography>
        </Box>
        <Box component="form" onSubmit={onSubmit} noValidate>
          <Stack spacing={3}>
            <TextField
              label="Course title"
              id="course-title"
              name="title"
              value={values.title}
              onChange={onFieldChange("title")}
              onBlur={onFieldBlur("title")}
              error={showError("title")}
              helperText={showError("title") ? errors.title : " "}
              required
              fullWidth
              inputProps={{ "aria-label": "Course title", maxLength: 255 }}
            />
            <TextField
              label="Description"
              id="course-description"
              name="description"
              value={values.description}
              onChange={onFieldChange("description")}
              onBlur={onFieldBlur("description")}
              error={showError("description")}
              helperText={showError("description") ? errors.description : " "}
              required
              fullWidth
              multiline
              minRows={5}
              inputProps={{ "aria-label": "Course description" }}
            />
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              justifyContent="center"
              sx={{ pt: 1 }}
            >
              <Button
                type="submit"
                variant="contained"
                size="large"
                startIcon={<SaveIcon />}
                disabled={isSubmitting}
                sx={{ minWidth: { sm: 168 }, px: 3 }}
              >
                {isSubmitting ? "Saving…" : submitLabel}
              </Button>
              {onClear && (
                <Button
                  type="button"
                  variant="outlined"
                  size="large"
                  startIcon={<ClearIcon />}
                  onClick={onClear}
                  disabled={isSubmitting}
                >
                  Clear
                </Button>
              )}
              {showCancel && onCancel && (
                <Button
                  type="button"
                  variant="outlined"
                  size="large"
                  startIcon={<ArrowBackIcon />}
                  onClick={onCancel}
                  disabled={isSubmitting}
                >
                  Cancel
                </Button>
              )}
            </Stack>
          </Stack>
        </Box>
      </CardContent>
    </Card>
  );
}
