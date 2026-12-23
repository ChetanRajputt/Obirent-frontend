"use client";

import NextLink from "next/link";
import { createTheme } from "@mui/material/styles";
import { palette } from "./palette";

export const theme = createTheme({
  cssVariables: true,
  palette,
  shape: { borderRadius: 10 },
  typography: {
    fontFamily: "var(--font-inter), system-ui, sans-serif",
    h1: { fontWeight: 700, letterSpacing: "-0.02em" },
    h2: { fontWeight: 700, letterSpacing: "-0.02em" },
    h3: { fontWeight: 600 },
    button: { textTransform: "none", fontWeight: 600 },
  },
  components: {
    MuiLink: { defaultProps: { component: NextLink } },
    MuiButtonBase: { defaultProps: { LinkComponent: NextLink } },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { borderRadius: 8 } },
    },
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: ({ theme }) => ({ border: `1px solid ${theme.palette.divider}` }),
      },
    },
    MuiTextField: { defaultProps: { size: "small", fullWidth: true } },
  },
});