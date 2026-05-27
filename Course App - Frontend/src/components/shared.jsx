import React from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Fade,
  Grid,
  Skeleton,
  Stack,
  Typography,
  alpha,
} from "@mui/material";
import SearchOffIcon from "@mui/icons-material/SearchOff";
import { gradients, brand } from "../theme";

export function AnimatedPage({ children }) {
  return (
    <Fade in timeout={400}>
      <div>{children}</div>
    </Fade>
  );
}

export function PageHeader({ title, subtitle, action, badge }) {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: { xs: "column", sm: "row" },
        justifyContent: "space-between",
        alignItems: { xs: "stretch", sm: "flex-start" },
        gap: 2,
        mb: 4,
      }}
    >
      <Box>
        {badge && (
          <Typography
            variant="overline"
            sx={{
              color: "primary.main",
              fontWeight: 700,
              letterSpacing: "0.08em",
              display: "block",
              mb: 0.5,
            }}
          >
            {badge}
          </Typography>
        )}
        <Typography
          component="h1"
          variant="h4"
          fontWeight={800}
          sx={{
            background: gradients.cardAccent,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          {title}
        </Typography>
        {subtitle && (
          <Typography variant="body1" color="text.secondary" sx={{ mt: 1, maxWidth: 520 }}>
            {subtitle}
          </Typography>
        )}
      </Box>
      {action}
    </Box>
  );
}

export function EmptyState({ title, description, actionLabel, onAction }) {
  return (
    <Card
      sx={{
        textAlign: "center",
        py: { xs: 6, md: 8 },
        px: 3,
        background: `linear-gradient(180deg, ${alpha(brand.primary, 0.04)} 0%, transparent 100%)`,
      }}
      role="status"
    >
      <Box
        sx={{
          width: 72,
          height: 72,
          borderRadius: "50%",
          mx: "auto",
          mb: 2,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: gradients.iconBg,
        }}
      >
        <SearchOffIcon sx={{ fontSize: 36, color: "primary.main" }} />
      </Box>
      <Typography variant="h6" fontWeight={700} gutterBottom>
        {title}
      </Typography>
      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ mb: 3, maxWidth: 400, mx: "auto" }}
      >
        {description}
      </Typography>
      {actionLabel && onAction && (
        <Button variant="contained" onClick={onAction} size="large">
          {actionLabel}
        </Button>
      )}
    </Card>
  );
}

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  confirmColor = "error",
  isLoading = false,
  onConfirm,
  onCancel,
}) {
  return (
    <Dialog
      open={open}
      onClose={isLoading ? undefined : onCancel}
      aria-labelledby="confirm-dialog-title"
      aria-describedby="confirm-dialog-description"
    >
      <DialogTitle id="confirm-dialog-title" sx={{ fontWeight: 700, pt: 3 }}>
        {title}
      </DialogTitle>
      <DialogContent>
        <DialogContentText id="confirm-dialog-description" color="text.secondary">
          {description}
        </DialogContentText>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 3, gap: 1 }}>
        <Button onClick={onCancel} disabled={isLoading} variant="outlined">
          {cancelLabel}
        </Button>
        <Button
          onClick={onConfirm}
          color={confirmColor}
          variant="contained"
          disabled={isLoading}
          autoFocus
        >
          {isLoading ? "Please wait…" : confirmLabel}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

function CourseCardSkeleton() {
  return (
    <Card sx={{ height: "100%", overflow: "hidden" }} aria-hidden="true">
      <Box sx={{ height: 4, background: gradients.cardAccent, opacity: 0.4 }} />
      <CardContent>
        <Skeleton variant="text" width="70%" height={32} />
        <Skeleton variant="text" width="100%" />
        <Skeleton variant="text" width="95%" />
        <Skeleton variant="rounded" width={80} height={24} sx={{ mt: 2 }} />
        <Stack direction="row" spacing={1} justifyContent="flex-end" sx={{ mt: 2 }}>
          <Skeleton variant="rounded" width={72} height={36} />
          <Skeleton variant="rounded" width={80} height={36} />
        </Stack>
      </CardContent>
    </Card>
  );
}

export function CourseListSkeleton({ count = 6 }) {
  return (
    <Grid container spacing={3} aria-label="Loading courses" aria-busy="true">
      {Array.from({ length: count }, (_, index) => (
        <Grid item xs={12} sm={6} lg={4} key={`skeleton-${index}`}>
          <CourseCardSkeleton />
        </Grid>
      ))}
    </Grid>
  );
}

export function CourseFormSkeleton() {
  return (
    <Card sx={{ maxWidth: 640, mx: "auto" }} aria-label="Loading course form" aria-busy="true">
      <Box sx={{ height: 4, background: gradients.cardAccent }} />
      <CardContent sx={{ p: { xs: 3, md: 4 } }}>
        <Skeleton variant="text" width="40%" height={40} sx={{ mb: 2 }} />
        <Skeleton variant="text" width="80%" height={24} sx={{ mb: 3 }} />
        <Stack spacing={3}>
          <Skeleton variant="rounded" height={56} />
          <Skeleton variant="rounded" height={140} />
          <Stack direction="row" spacing={2} justifyContent="center">
            <Skeleton variant="rounded" width={140} height={44} />
            <Skeleton variant="rounded" width={100} height={44} />
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
}
