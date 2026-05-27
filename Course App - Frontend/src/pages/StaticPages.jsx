import React from "react";
import {
  Box,
  Card,
  CardContent,
  Grid,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Stack,
  Typography,
  alpha,
} from "@mui/material";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import CodeIcon from "@mui/icons-material/Code";
import ContactSupportIcon from "@mui/icons-material/ContactSupport";
import { useDocumentTitle } from "../hooks/misc";
import { AnimatedPage, PageHeader } from "../components/shared";
import { gradients, brand } from "../theme";

const STACK = [
  "React.js",
  "React Router",
  "Material UI (MUI)",
  "Axios",
  "Spring Boot REST API",
];

const CONTACT_ROWS = [
  { icon: EmailIcon, label: "Email", value: "contactanjali507@gmail.com", color: brand.primary },
  { icon: PhoneIcon, label: "Phone", value: "+91 91000 00000", color: brand.secondary },
  { icon: LocationOnIcon, label: "Address", value: "Hyderabad, Telangana, India", color: brand.accent },
  {
    icon: GitHubIcon,
    label: "GitHub",
    value: "github.com/Anjali17aj",
    href: "https://github.com/Anjali17aj",
    color: brand.primary,
  },
  {
    icon: LinkedInIcon,
    label: "LinkedIn",
    value: "linkedin.com/in/anjali-kumari17",
    href: "https://www.linkedin.com/in/anjali-kumari17/",
    color: brand.secondary,
  },
];

export function AboutPage() {
  useDocumentTitle("About | Course App");

  return (
    <AnimatedPage>
      <PageHeader
        badge="About"
        title="About Course App"
        subtitle="A full-stack application for managing courses with a modern React interface."
      />
      <Grid container spacing={3}>
        <Grid item xs={12} md={7}>
          <Card sx={{ height: "100%" }}>
            <Box sx={{ height: 4, background: gradients.cardAccent }} />
            <CardContent sx={{ p: { xs: 3, md: 4 } }}>
              <Typography variant="body1" color="text.secondary" paragraph sx={{ lineHeight: 1.8 }}>
                Course App helps you create, search, update, and delete courses through an
                intuitive dashboard. Built with clean architecture and responsive design for
                desktop and mobile.
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8 }}>
                The frontend connects to a Spring Boot REST API with MySQL persistence,
                validation, and pagination support.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={5}>
          <Card sx={{ height: "100%" }}>
            <Box sx={{ height: 4, background: gradients.cardAccent }} />
            <CardContent sx={{ p: { xs: 3, md: 4 } }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
                <CodeIcon color="primary" />
                <Typography component="h2" variant="h6" fontWeight={700}>
                  Technologies
                </Typography>
              </Box>
              <List dense aria-label="Technology stack">
                {STACK.map((item) => (
                  <ListItem key={item} disableGutters sx={{ py: 0.75 }}>
                    <ListItemIcon sx={{ minWidth: 36 }}>
                      <CheckCircleOutlineIcon color="primary" fontSize="small" aria-hidden />
                    </ListItemIcon>
                    <ListItemText
                      primary={item}
                      primaryTypographyProps={{ fontWeight: 500 }}
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </AnimatedPage>
  );
}

export function ContactPage() {
  useDocumentTitle("Contact | Course App");

  return (
    <AnimatedPage>
      <PageHeader
        badge="Support"
        title="Contact us"
        subtitle="Questions or feedback? Reach out anytime."
      />
      <Card sx={{ maxWidth: 640, overflow: "hidden" }}>
        <Box sx={{ height: 4, background: gradients.cardAccent }} />
        <CardContent sx={{ p: { xs: 3, md: 4 } }}>
          <Stack spacing={2.5} component="address" sx={{ fontStyle: "normal" }}>
            {CONTACT_ROWS.map((row) => {
              const Icon = row.icon;
              return (
                <Box
                  key={row.label}
                  sx={{
                    display: "flex",
                    gap: 2,
                    alignItems: "flex-start",
                    p: 2,
                    borderRadius: 2,
                    transition: "background 0.2s ease",
                    "&:hover": { bgcolor: alpha(row.color, 0.04) },
                  }}
                >
                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      borderRadius: 2,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: `linear-gradient(135deg, ${alpha(row.color, 0.15)} 0%, ${alpha(row.color, 0.05)} 100%)`,
                    }}
                  >
                    <Icon sx={{ color: row.color }} aria-hidden />
                  </Box>
                  <Box>
                    <Typography variant="subtitle2" fontWeight={700}>
                      {row.label}
                    </Typography>
                    {row.href ? (
                      <Typography
                        component="a"
                        href={row.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="body2"
                        sx={{
                          color: "primary.main",
                          textDecoration: "none",
                          fontWeight: 500,
                          "&:hover": { textDecoration: "underline" },
                        }}
                      >
                        {row.value}
                      </Typography>
                    ) : (
                      <Typography variant="body2" color="text.secondary">
                        {row.value}
                      </Typography>
                    )}
                  </Box>
                </Box>
              );
            })}
          </Stack>
          <Box
            sx={{
              mt: 3,
              p: 2,
              borderRadius: 2,
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              bgcolor: alpha(brand.primary, 0.04),
            }}
          >
            <ContactSupportIcon color="primary" />
            <Typography variant="body2" color="text.secondary">
              We typically respond within 24 hours on business days.
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </AnimatedPage>
  );
}
