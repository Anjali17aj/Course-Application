import React, { useCallback, useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Chip,
  Typography,
  alpha,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import ScheduleIcon from "@mui/icons-material/Schedule";
import { courseEditPath } from "../config";
import { formatDateTime } from "../api";
import { ConfirmDialog } from "./shared";
import { gradients, brand } from "../theme";

export default function CourseCard({ course, onDelete }) {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleConfirmDelete = useCallback(async () => {
    setIsDeleting(true);
    try {
      await onDelete(course.id);
      setConfirmOpen(false);
    } finally {
      setIsDeleting(false);
    }
  }, [course.id, onDelete]);

  return (
    <>
      <Card
        sx={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          "&:hover": {
            transform: "translateY(-6px)",
            boxShadow: "0 16px 40px rgba(15, 23, 42, 0.14)",
            borderColor: alpha(brand.primary, 0.25),
          },
        }}
      >
        <Box sx={{ height: 4, background: gradients.cardAccent }} />
        <CardContent sx={{ flexGrow: 1, pt: 2.5 }}>
          <Box sx={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 1, mb: 1.5 }}>
            <Typography
              component="h2"
              variant="h6"
              fontWeight={700}
              sx={{ lineHeight: 1.35, flex: 1 }}
            >
              {course.title}
            </Typography>
            <Chip
              label={`#${course.id}`}
              size="small"
              sx={{
                fontWeight: 700,
                bgcolor: alpha(brand.primary, 0.08),
                color: "primary.main",
                border: "none",
              }}
            />
          </Box>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              mb: 2,
              display: "-webkit-box",
              WebkitLineClamp: 3,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              lineHeight: 1.6,
            }}
          >
            {course.description}
          </Typography>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
              <ScheduleIcon sx={{ fontSize: 14, color: "text.disabled" }} />
              <Typography variant="caption" color="text.disabled">
                Created {formatDateTime(course.createdAt)}
              </Typography>
            </Box>
            <Typography variant="caption" color="text.disabled" sx={{ pl: 2.5 }}>
              Updated {formatDateTime(course.updatedAt)}
            </Typography>
          </Box>
        </CardContent>
        <CardActions
          sx={{
            px: 2,
            pb: 2.5,
            pt: 0,
            gap: 1,
            borderTop: 1,
            borderColor: alpha("#64748B", 0.08),
            bgcolor: alpha("#F8FAFC", 0.5),
          }}
        >
          <Button
            component={RouterLink}
            to={courseEditPath(course.id)}
            variant="outlined"
            size="small"
            startIcon={<EditIcon />}
            aria-label={`Edit ${course.title}`}
            sx={{ flex: 1 }}
          >
            Edit
          </Button>
          <Button
            variant="outlined"
            color="error"
            size="small"
            startIcon={<DeleteIcon />}
            onClick={() => setConfirmOpen(true)}
            aria-label={`Delete ${course.title}`}
            sx={{ flex: 1 }}
          >
            Delete
          </Button>
        </CardActions>
      </Card>

      <ConfirmDialog
        open={confirmOpen}
        title="Delete course?"
        description={`Delete "${course.title}"? This cannot be undone.`}
        confirmLabel="Delete"
        isLoading={isDeleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => !isDeleting && setConfirmOpen(false)}
      />
    </>
  );
}
