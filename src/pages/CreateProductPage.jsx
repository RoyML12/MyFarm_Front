import React from "react";
import { Box, Container } from "@mui/material";
import ProductForm from "../components/Store/Seller/ProductForm";
import StoreNavbar from "../components/Store/StoreNavbar";

export default function CreateProductPage() {
  return (
    <>
    <StoreNavbar />
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#f4f5f2",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 12% 18%, rgba(61, 145, 87, 0.10) 0%, rgba(61, 145, 87, 0.04) 18%, transparent 36%), radial-gradient(circle at 88% 12%, rgba(174, 216, 186, 0.45) 0%, rgba(174, 216, 186, 0.16) 22%, transparent 44%)",
          pointerEvents: "none",
        }}
      />

      <Container
        maxWidth="lg"
        sx={{
          position: "relative",
          zIndex: 1,
          py: { xs: 4, md: 5 },
        }}
      >
        <ProductForm />
      </Container>
    </Box>
    </>
  );
}