import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider, createTheme } from "@mui/material";

// Custom theme to match your design specs
const theme = createTheme({
  palette: {
    primary: {
      main: "#2563eb", // The "View Graph" blue
    },
    secondary: {
      main: "#10b981", // The Bar green
    },
    warning: {
      main: "#f59e0b", // The "Selected" orange
    },
    background: {
      default: "#f8fafc", // Light gray/blue background
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          fontWeight: 600,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
        },
      },
    },
  },
});

export default theme;
