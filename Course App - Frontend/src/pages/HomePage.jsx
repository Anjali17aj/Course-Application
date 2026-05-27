import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  Typography,
  alpha,
} from "@mui/material";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { ROUTES } from "../config";
import { useDocumentTitle } from "../hooks/misc";
import { AnimatedPage } from "../components/shared";
import { gradients, brand } from "../theme";

const FEATURES = [
  {
    Icon: MenuBookIcon,
    title: "Browse courses",
    text: "Search, paginate, and explore all courses in one place.",
    color: brand.primary,
  },
  {
    Icon: AddCircleOutlineIcon,
    title: "Add & edit",
    text: "Create new courses or update existing ones in seconds.",
    color: brand.secondary,
  },
  {
    Icon: TrendingUpIcon,
    title: "Learn & grow",
    text: "Structured content with titles and descriptions for every course.",
    color: brand.accent,
  },
];

export default function HomePage() {
  const navigate = useNavigate();
  useDocumentTitle("Home | Course App");

  return (
    <AnimatedPage>
      <Box>
        <Card
          sx={{
            mb: 4,
            overflow: "hidden",
            border: "none",
            background: gradients.hero,
            color: "white",
            position: "relative",
            boxShadow: "0 20px 60px rgba(15, 23, 42, 0.35)",
          }}
        >
          <Box
            sx={{
              position: "absolute",
              top: -60,
              right: -60,
              width: 220,
              height: 220,
              borderRadius: "50%",
              background: alpha("#fff", 0.08),
            }}
          />
          <Box
            sx={{
              position: "absolute",
              bottom: -40,
              left: "30%",
              width: 140,
              height: 140,
              borderRadius: "50%",
              background: alpha("#fff", 0.05),
            }}
          />
          <CardContent sx={{ py: { xs: 5, md: 7 }, px: { xs: 3, md: 6 }, position: "relative" }}>
            <Typography component="h1" variant="h3" gutterBottom fontWeight={800} sx={{ maxWidth: 640 }}>
              Unlock your potential with Course App
            </Typography>
            <Typography variant="body1" sx={{ maxWidth: 560, opacity: 0.92, mb: 4, fontSize: "1.05rem", lineHeight: 1.7 }}>
              Manage learning paths with a beautiful, responsive interface backed by a Spring Boot REST API.
            </Typography>
            <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
              <Button
                variant="contained"
                size="large"
                endIcon={<ArrowForwardIcon />}
                sx={{
                  bgcolor: "#FFFFFF",
                  backgroundImage: "none",
                  color: brand.navy,
                  fontWeight: 700,
                  px: 3,
                  boxShadow: "0 4px 16px rgba(0, 0, 0, 0.15)",
                  "& .MuiButton-endIcon": { color: brand.navy },
                  "&:hover": {
                    bgcolor: "#F8FAFC",
                    backgroundImage: "none",
                    transform: "translateY(-1px)",
                    boxShadow: "0 6px 20px rgba(0, 0, 0, 0.2)",
                  },
                }}
                onClick={() => navigate(ROUTES.COURSES)}
              >
                View courses
              </Button>
              <Button
                variant="outlined"
                size="large"
                sx={{
                  borderColor: alpha("#fff", 0.6),
                  borderWidth: 2,
                  color: "white",
                  px: 3,
                  "&:hover": {
                    borderWidth: 2,
                    borderColor: "white",
                    bgcolor: alpha("#fff", 0.1),
                  },
                }}
                onClick={() => navigate(ROUTES.ADD_COURSE)}
              >
                Add course
              </Button>
            </Box>
          </CardContent>
        </Card>

        <Grid container spacing={3}>
          {FEATURES.map(({ Icon, title, text, color }) => (
            <Grid item xs={12} md={4} key={title}>
              <Card
                sx={{
                  height: "100%",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: `0 12px 32px ${alpha(color, 0.15)}`,
                  },
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box
                    sx={{
                      width: 56,
                      height: 56,
                      borderRadius: 2.5,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      mb: 2,
                      background: `linear-gradient(135deg, ${alpha(color, 0.15)} 0%, ${alpha(color, 0.05)} 100%)`,
                    }}
                  >
                    <Icon sx={{ fontSize: 28, color }} aria-hidden />
                  </Box>
                  <Typography component="h2" variant="h6" gutterBottom fontWeight={700}>
                    {title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                    {text}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </AnimatedPage>
  );
}
