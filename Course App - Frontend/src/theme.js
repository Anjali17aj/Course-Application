import { createTheme, alpha } from "@mui/material/styles";

const primary = {
  main: "#1E3A8A",
  light: "#3B82F6",
  dark: "#0F172A",
  contrastText: "#ffffff",
};

const secondary = {
  main: "#172554",
  light: "#1E40AF",
  dark: "#020617",
  contrastText: "#ffffff",
};

export const brand = {
  primary: primary.main,
  secondary: secondary.light,
  accent: "#0C4A6E",
  navy: primary.dark,
  highlight: "#60A5FA",
};

const theme = createTheme({
  palette: {
    mode: "light",
    primary,
    secondary,
    background: {
      default: "#EEF2F7",
      paper: "#FFFFFF",
    },
    text: {
      primary: "#0F172A",
      secondary: "#475569",
    },
    divider: alpha("#64748B", 0.12),
    success: { main: "#10B981" },
    error: { main: "#EF4444" },
  },
  typography: {
    fontFamily: '"Plus Jakarta Sans", "Segoe UI", Roboto, sans-serif',
    h4: { fontWeight: 800, letterSpacing: "-0.02em" },
    h5: { fontWeight: 700, letterSpacing: "-0.01em" },
    h6: { fontWeight: 700 },
    subtitle1: { fontWeight: 600 },
    button: { fontWeight: 600 },
  },
  shape: { borderRadius: 14 },
  shadows: [
    "none",
    "0 1px 2px rgba(15, 23, 42, 0.05)",
    "0 4px 12px rgba(15, 23, 42, 0.07)",
    "0 8px 24px rgba(15, 23, 42, 0.09)",
    "0 12px 32px rgba(15, 23, 42, 0.11)",
    ...Array(20).fill("0 12px 32px rgba(15, 23, 42, 0.11)"),
  ],
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          background:
            "radial-gradient(ellipse at 0% 0%, rgba(15, 23, 42, 0.06) 0%, transparent 50%), radial-gradient(ellipse at 100% 100%, rgba(30, 58, 138, 0.08) 0%, transparent 50%), #EEF2F7",
          minHeight: "100vh",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          borderRadius: 12,
          padding: "10px 20px",
          boxShadow: "none",
          "&:hover": { boxShadow: "0 4px 14px rgba(15, 23, 42, 0.2)" },
        },
        containedPrimary: {
          background: `linear-gradient(135deg, ${primary.main} 0%, ${secondary.light} 100%)`,
          "&:hover": {
            background: `linear-gradient(135deg, ${primary.dark} 0%, ${primary.main} 100%)`,
          },
        },
        outlined: {
          borderWidth: 1.5,
          "&:hover": { borderWidth: 1.5 },
        },
      },
    },
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: {
          border: "1px solid",
          borderColor: alpha("#64748B", 0.12),
          boxShadow: "0 4px 20px rgba(15, 23, 42, 0.05)",
          transition: "transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease",
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            borderRadius: 12,
            backgroundColor: alpha("#FFFFFF", 0.8),
            transition: "box-shadow 0.2s ease",
            "&.Mui-focused": {
              boxShadow: `0 0 0 3px ${alpha(primary.main, 0.18)}`,
            },
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { fontWeight: 600, borderRadius: 8 },
      },
    },
    MuiPagination: {
      styleOverrides: {
        ul: { gap: 4 },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 20,
          boxShadow: "0 24px 48px rgba(15, 23, 42, 0.18)",
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: { borderRadius: 12 },
      },
    },
    MuiListItemButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          marginBottom: 4,
          "&.Mui-selected": {
            background: `linear-gradient(135deg, ${alpha(primary.main, 0.14)} 0%, ${alpha(secondary.light, 0.1)} 100%)`,
            borderLeft: `3px solid ${primary.main}`,
            "&:hover": {
              background: `linear-gradient(135deg, ${alpha(primary.main, 0.18)} 0%, ${alpha(secondary.light, 0.12)} 100%)`,
            },
          },
        },
      },
    },
  },
});

export const gradients = {
  hero: `linear-gradient(135deg, ${secondary.dark} 0%, ${primary.dark} 35%, ${primary.main} 70%, ${secondary.light} 100%)`,
  sidebar: `linear-gradient(180deg, ${secondary.dark} 0%, ${primary.dark} 45%, ${primary.main} 100%)`,
  cardAccent: `linear-gradient(90deg, ${primary.main}, ${secondary.light})`,
  iconBg: `linear-gradient(135deg, ${alpha(primary.main, 0.18)} 0%, ${alpha(secondary.light, 0.12)} 100%)`,
};

export default theme;
