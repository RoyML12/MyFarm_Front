import React from "react";
import { Box, Paper } from "@mui/material";
import { resolveImageUrl } from "../../../utils/media";

export default function ProductGallery({ product }) {
  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 1, sm: 1.5 },
        borderRadius: { xs: "24px", sm: "32px" },
        backgroundColor: "rgba(255,255,255,0.92)",
        border: "1px solid rgba(30, 49, 38, 0.06)",
        boxShadow: "0 18px 36px rgba(0,0,0,0.05)",
        height: "100%",
        display: "flex",
      }}
    >
      <Box
        sx={{
          width: "100%",
          minHeight: { xs: 240, sm: 320, md: "100%" },
          borderRadius: { xs: "20px", sm: "24px" },
          overflow: "hidden",
          backgroundColor: "#edf5ef",
          display: "flex",
        }}
      >
        <Box
          component="img"
          src={resolveImageUrl(product.image)}
          alt={product.name}
          sx={{
            width: "100%",
            height: "100%",
            minHeight: { xs: 240, sm: 320, md: "100%" },
            objectFit: "cover",
            display: "block",
          }}
        />
      </Box>
    </Paper>
  );
}
