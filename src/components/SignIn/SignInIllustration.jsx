import React from "react";
import { Box } from "@mui/material";
import farmerCow from "../../assets/farmer-cow.webp";

export default function SignInIllustration() {
  return (
    <Box
      sx={{
        display: { xs: "none", sm: "flex" },
        justifyContent: "center",
        alignItems: "center",
        order: { xs: 2, md: 2 },
        width: "100%",
        height: "100%",
        minHeight: 0,
        overflow: "hidden",
      }}
    >
      <Box
        component="img"
        src={farmerCow}
        alt="Farmer and cow"
        sx={{
          display: "block",
          width: "100%",
          maxWidth: { xs: "280px", sm: "340px", md: "390px", lg: "460px" },
          maxHeight: {
            xs: "260px",
            sm: "320px",
            md: "60vh",
            lg: "62vh",
          },
          objectFit: "contain",
          mx: "auto",
          userSelect: "none",
        }}
      />
    </Box>
  );
}