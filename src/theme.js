import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  shape: {
    borderRadius: 12
  },
  palette: {
    primary: {
      main: "#4F46E5"
    },
    background: {
      default: "#F4F6F8"
    }
  },
  typography: {
    fontFamily: "Inter, sans-serif"
  }
});

export default theme;
