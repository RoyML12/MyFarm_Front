import React from "react";
import { Box } from "@mui/material";
import LoginLeftContent from "../components/SignIn/SignInLeftContent";
import LoginIllustration from "../components/SignIn/SignInIllustration";
import LoginForm from "../components/SignIn/SignInForm";

export default function SignInPage() {
  return (
    <Box
      sx={{
        minHeight: "100dvh",
        bgcolor: "#f3f3ef",
        position: "relative",
        overflowX: "hidden",
        overflowY: "auto",
      }}
    >
      {/* Degradado principal izquierdo */}
      <Box
        sx={{
          position: "absolute",
          left: { xs: "-35%", md: "-12%", lg: "-10%" },
          bottom: { xs: "-12%", md: "-18%", lg: "-18%" },
          width: { xs: "170%", md: "68%", lg: "60%" },
          height: { xs: "72%", md: "92%", lg: "96%" },
          zIndex: 0,
          pointerEvents: "none",
          background: `
            radial-gradient(
              ellipse at 18% 82%,
              rgba(169, 216, 182, 0.95) 0%,
              rgba(169, 216, 182, 0.62) 22%,
              rgba(169, 216, 182, 0.28) 40%,
              rgba(169, 216, 182, 0.10) 54%,
              rgba(243, 243, 239, 0) 72%
            )
          `,
        }}
      />

      {/* Tinte lateral suave */}
      <Box
        sx={{
          position: "absolute",
          left: 0,
          top: 0,
          width: { xs: "46%", md: "24%", lg: "20%" },
          height: "100%",
          zIndex: 0,
          pointerEvents: "none",
          background: `
            linear-gradient(
              90deg,
              rgba(182, 219, 191, 0.10) 0%,
              rgba(182, 219, 191, 0.05) 42%,
              rgba(243, 243, 239, 0) 100%
            )
          `,
        }}
      />

      <Box
        sx={{
          position: "relative",
          zIndex: 1,
          minHeight: "100dvh",
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "1.05fr 1fr 0.92fr",
          },
          alignItems: { xs: "start", md: "center" },
          px: { xs: 2, sm: 4, md: 7, lg: 10 },
          py: { xs: 3, sm: 4, md: 0 },
          columnGap: { md: 2, lg: 4 },
          rowGap: { xs: 2.5, sm: 3.5, md: 0 },
          boxSizing: "border-box",
          overflowX: "hidden",
        }}
      >
        <LoginLeftContent />
        <LoginIllustration />
        <LoginForm />
      </Box>
    </Box>
  );
}