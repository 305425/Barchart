// App.js
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom"; // Remove BrowserRouter
import { ThemeProvider, CssBaseline, Container, Box } from "@mui/material";
import ConfigPage from "./pages/ConfigPage";
import DisplayPage from "./pages/DisplayPage";
import theme from "./theme/theme";

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          minHeight: "100vh",
          background: "linear-gradient(180deg, #ffffff 0%, #ebf2ff 100%)",
          py: 6,
        }}
      >
        <Container maxWidth="lg">
          <Routes>
            <Route path="/" element={<ConfigPage />} />
            <Route path="/display" element={<DisplayPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Container>
      </Box>
    </ThemeProvider>
  );
}
export default App;
