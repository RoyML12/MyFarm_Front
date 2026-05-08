import React, { useEffect, useState } from "react";
import { Box, Button, Container, Paper, Stack, Typography } from "@mui/material";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import { useNavigate, useParams } from "react-router-dom";
import ProductGallery from "../components/Store/ProductDetail/ProductGallery";
import ProductInfo from "../components/Store/ProductDetail/ProductInfo";
import ProductSpecs from "../components/Store/ProductDetail/ProductSpecs";
import SellerBox from "../components/Store/ProductDetail/SellerBox";
import StoreNavbar from "../components/Store/StoreNavbar";
import { publicRequest } from "../services/api";

export default function ProductDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await publicRequest(`/products/${id}`);
        setProduct(data);
      } catch (err) {
        setError(err.message || "Producto no encontrado");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <>
        <StoreNavbar />
        <Box sx={{ minHeight: "100vh", backgroundColor: "#f4f5f2", display: "flex", alignItems: "center", justifyContent: "center", px: 2 }}>
          <Paper elevation={0} sx={{ maxWidth: 520, width: "100%", p: 4, borderRadius: "30px", textAlign: "center", backgroundColor: "rgba(255,255,255,0.92)", border: "1px solid rgba(30, 49, 38, 0.06)" }}>
            <Typography sx={{ fontSize: "1.6rem", fontWeight: 900, color: "#151715", mb: 1 }}>Cargando producto...</Typography>
          </Paper>
        </Box>
      </>
    );
  }

  if (!product) {
    return (
      <>
        <StoreNavbar />
        <Box sx={{ minHeight: "100vh", backgroundColor: "#f4f5f2", display: "flex", alignItems: "center", justifyContent: "center", px: 2 }}>
          <Paper elevation={0} sx={{ maxWidth: 520, width: "100%", p: 4, borderRadius: "30px", textAlign: "center", backgroundColor: "rgba(255,255,255,0.92)", border: "1px solid rgba(30, 49, 38, 0.06)" }}>
            <Typography sx={{ fontSize: "1.6rem", fontWeight: 900, color: "#151715", mb: 1 }}>Producto no encontrado</Typography>
            <Typography sx={{ color: "#6a726c", lineHeight: 1.7, mb: 2.5 }}>{error || "No existe un producto con ese identificador."}</Typography>
            <Button variant="contained" onClick={() => navigate("/store")} sx={{ borderRadius: "16px", textTransform: "none", backgroundColor: "#239b56" }}>Volver a la tienda</Button>
          </Paper>
        </Box>
      </>
    );
  }

  return (
    <>
      <StoreNavbar />
      <Box sx={{ minHeight: "100vh", backgroundColor: "#f4f5f2", position: "relative", overflowX: "hidden" }}>
        <Box sx={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 12% 18%, rgba(61, 145, 87, 0.12) 0%, rgba(61, 145, 87, 0.05) 18%, transparent 36%), radial-gradient(circle at 88% 12%, rgba(174, 216, 186, 0.55) 0%, rgba(174, 216, 186, 0.18) 22%, transparent 44%)", pointerEvents: "none" }} />

        <Container maxWidth="xl" sx={{ position: "relative", zIndex: 1, py: { xs: 3, md: 5 } }}>
          <Button startIcon={<ArrowBackRoundedIcon />} onClick={() => navigate(-1)} sx={{ mb: 2.5, textTransform: "none", fontWeight: 800, color: "#239b56", borderRadius: "14px" }}>
            Volver
          </Button>

          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", lg: "1.15fr 0.95fr" }, gap: { xs: 3, md: 3.5 } }}>
            <ProductGallery product={product} />
            <ProductInfo product={product} />
          </Box>

          <Box sx={{ mt: { xs: 3, md: 3.5 }, display: "grid", gridTemplateColumns: { xs: "1fr", xl: "1.15fr 0.95fr" }, gap: { xs: 3, md: 3.5 } }}>
            <ProductSpecs product={product} />
            <Stack spacing={3}>
              <SellerBox product={product} />
            </Stack>
          </Box>
        </Container>
      </Box>
    </>
  );
}
