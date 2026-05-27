import React, { useCallback, useMemo, useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import {
  AppBar,
  Box,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
  alpha,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import HomeIcon from "@mui/icons-material/Home";
import AddIcon from "@mui/icons-material/Add";
import ViewListIcon from "@mui/icons-material/ViewList";
import InfoIcon from "@mui/icons-material/Info";
import ContactMailIcon from "@mui/icons-material/ContactMail";
import SchoolIcon from "@mui/icons-material/School";
import AutoStoriesIcon from "@mui/icons-material/AutoStories";
import { NAV_ITEMS } from "./config";
import { brand, gradients } from "./theme";

const DRAWER_WIDTH = 280;

const NAV_ICONS = {
  "/": HomeIcon,
  "/view-courses": ViewListIcon,
  "/add-course": AddIcon,
  "/about": InfoIcon,
  "/contact": ContactMailIcon,
};

export default function MainLayout() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const currentLabel = useMemo(
    () =>
      NAV_ITEMS.find((item) => item.path === location.pathname)?.label ??
      "Course App",
    [location.pathname]
  );

  const closeMobileDrawer = useCallback(() => setMobileOpen(false), []);
  const toggleMobileDrawer = useCallback(
    () => setMobileOpen((open) => !open),
    []
  );

  const drawer = (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background: gradients.sidebar,
        color: "white",
      }}
    >
      <Toolbar sx={{ gap: 1.5, py: 2.5, px: 2.5 }}>
        <Box
          sx={{
            width: 44,
            height: 44,
            borderRadius: 2.5,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: alpha("#fff", 0.15),
            backdropFilter: "blur(8px)",
          }}
        >
          <SchoolIcon sx={{ color: "white" }} aria-hidden />
        </Box>
        <Box>
          <Typography variant="h6" fontWeight={800} sx={{ lineHeight: 1.2 }}>
            Course App
          </Typography>
          <Typography variant="caption" sx={{ opacity: 0.75 }}>
            Learn & manage
          </Typography>
        </Box>
      </Toolbar>

      <List component="nav" aria-label="Main navigation" sx={{ flex: 1, px: 1.5, py: 1 }}>
        {NAV_ITEMS.map((item) => {
          const Icon = NAV_ICONS[item.path];
          const selected = location.pathname === item.path;
          return (
            <ListItemButton
              key={item.path}
              component={Link}
              to={item.path}
              selected={selected}
              onClick={closeMobileDrawer}
              sx={{
                borderRadius: 2,
                mb: 0.5,
                color: "white",
                "& .MuiListItemIcon-root": { color: selected ? "white" : alpha("#fff", 0.7) },
                "&.Mui-selected": {
                  bgcolor: alpha("#fff", 0.15),
                  borderLeft: `3px solid ${brand.highlight}`,
                  "&:hover": { bgcolor: alpha("#fff", 0.2) },
                },
                "&:hover": { bgcolor: alpha("#fff", 0.08) },
              }}
            >
              <ListItemIcon sx={{ minWidth: 40 }}>
                <Icon fontSize="small" />
              </ListItemIcon>
              <ListItemText
                primary={item.label}
                primaryTypographyProps={{ fontWeight: selected ? 700 : 500, fontSize: "0.925rem" }}
              />
            </ListItemButton>
          );
        })}
      </List>

      <Box sx={{ p: 2.5, mt: "auto" }}>
        <Box
          sx={{
            p: 2,
            borderRadius: 2.5,
            background: alpha("#fff", 0.08),
            border: `1px solid ${alpha("#fff", 0.12)}`,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.5 }}>
            <AutoStoriesIcon sx={{ fontSize: 18, opacity: 0.9 }} />
            <Typography variant="caption" fontWeight={700}>
              Tip
            </Typography>
          </Box>
          <Typography variant="caption" sx={{ opacity: 0.8, lineHeight: 1.5 }}>
            Use search on the courses page to find titles quickly.
          </Typography>
        </Box>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          width: { md: `calc(100% - ${DRAWER_WIDTH}px)` },
          ml: { md: `${DRAWER_WIDTH}px` },
          bgcolor: alpha("#FFFFFF", 0.85),
          backdropFilter: "blur(12px)",
          color: "text.primary",
          borderBottom: 1,
          borderColor: alpha("#64748B", 0.1),
        }}
      >
        <Toolbar sx={{ minHeight: { xs: 64, sm: 70 } }}>
          {isMobile && (
            <IconButton
              edge="start"
              onClick={toggleMobileDrawer}
              sx={{ mr: 1, color: "primary.main" }}
              aria-label="Open navigation menu"
            >
              <MenuIcon />
            </IconButton>
          )}
          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="h6" noWrap component="p" sx={{ fontWeight: 700 }}>
              {currentLabel}
            </Typography>
            <Typography variant="caption" color="text.secondary" sx={{ display: { xs: "none", sm: "block" } }}>
              Course Application
            </Typography>
          </Box>
        </Toolbar>
      </AppBar>

      <Box
        component="nav"
        aria-label="Sidebar"
        sx={{ width: { md: DRAWER_WIDTH }, flexShrink: { md: 0 } }}
      >
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={closeMobileDrawer}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: "block", md: "none" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: DRAWER_WIDTH,
              border: "none",
            },
          }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: "none", md: "block" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: DRAWER_WIDTH,
              border: "none",
              boxShadow: "4px 0 24px rgba(15, 23, 42, 0.08)",
            },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>

      <Box
        component="main"
        id="main-content"
        sx={{
          flexGrow: 1,
          p: { xs: 2, sm: 3, md: 4 },
          width: { md: `calc(100% - ${DRAWER_WIDTH}px)` },
          mt: { xs: 8, sm: 9 },
          maxWidth: 1400,
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
}
