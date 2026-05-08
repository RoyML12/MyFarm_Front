import { createTheme, responsiveFontSizes } from "@mui/material/styles";

let theme = createTheme({
  palette: {
    primary: {
      main: "#239b56",
      dark: "#1f874a",
    },
    background: {
      default: "#f4f5f2",
    },
  },
  typography: {
    fontFamily:
      'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        "*, *::before, *::after": {
          boxSizing: "border-box",
        },
        html: {
          width: "100%",
          minHeight: "100%",
          overflowX: "hidden",
          WebkitTextSizeAdjust: "100%",
        },
        body: {
          width: "100%",
          minHeight: "100%",
          margin: 0,
          overflowX: "hidden",
          backgroundColor: "#f4f5f2",
        },
        "#root": {
          minHeight: "100%",
          overflowX: "hidden",
        },
        img: {
          maxWidth: "100%",
        },
        "button, input, textarea, select": {
          font: "inherit",
        },
      },
    },
    MuiContainer: {
      styleOverrides: {
        root: {
          "@media (max-width:600px)": {
            paddingLeft: "16px",
            paddingRight: "16px",
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          minWidth: 0,
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          margin: "16px",
          maxWidth: "calc(100vw - 32px)",
        },
      },
    },
  },
});

theme = responsiveFontSizes(theme);

export default theme;
