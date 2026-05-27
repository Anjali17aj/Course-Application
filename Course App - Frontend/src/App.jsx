import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import theme from "./theme";
import { SnackbarProvider } from "./SnackbarContext";
import MainLayout from "./MainLayout";
import { ROUTES } from "./config";
import HomePage from "./pages/HomePage";
import CoursesPage from "./pages/CoursesPage";
import { AddCoursePage, EditCoursePage } from "./pages/CourseFormPages";
import { AboutPage, ContactPage } from "./pages/StaticPages";

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <SnackbarProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<MainLayout />}>
              <Route path={ROUTES.HOME} element={<HomePage />} />
              <Route path={ROUTES.COURSES} element={<CoursesPage />} />
              <Route path={ROUTES.ADD_COURSE} element={<AddCoursePage />} />
              <Route path={ROUTES.EDIT_COURSE} element={<EditCoursePage />} />
              <Route path={ROUTES.ABOUT} element={<AboutPage />} />
              <Route path={ROUTES.CONTACT} element={<ContactPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </SnackbarProvider>
    </ThemeProvider>
  );
}

export default App;
