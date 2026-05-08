import React, { useEffect, useState } from "react";
import { Box, Container, Paper, Typography } from "@mui/material";
import { useParams } from "react-router-dom";
import ProductForm from "../components/Store/Seller/ProductForm";
import StoreNavbar from "../components/Store/StoreNavbar";
import { apiRequest } from "../services/api";

export default function EditProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await apiRequest(`/products/${id}`);
        setProduct(data);
      } catch (err) {
        setError(err.message || "No existe un producto editable con ese identificador.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  return (
    <>
      <StoreNavbar />
      <Box sx={{ minHeight: "100vh", backgroundColor: "#f4f5f2", position: "relative", overflow: "hidden" }}>
        <Box sx={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 12% 18%, rgba(61, 145, 87, 0.10) 0%, rgba(61, 145, 87, 0.04) 18%, transparent 36%), radial-gradient(circle at 88% 12%, rgba(174, 216, 186, 0.45) 0%, rgba(174, 216, 186, 0.16) 22%, transparent 44%)", pointerEvents: "none" }} />

        <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1, py: { xs: 4, md: 5 } }}>
          {loading ? (
            <Paper elevation={0} sx={{ p: 4, borderRadius: "30px", backgroundColor: "rgba(255,255,255,0.92)", border: "1px solid rgba(30, 49, 38, 0.06)", textAlign: "center" }}>
              <Typography sx={{ fontSize: "1.6rem", fontWeight: 900, color: "#151715", mb: 1 }}>Cargando producto...</Typography>
            </Paper>
          ) : !product ? (
            <Paper elevation={0} sx={{ p: 4, borderRadius: "30px", backgroundColor: "rgba(255,255,255,0.92)", border: "1px solid rgba(30, 49, 38, 0.06)", textAlign: "center" }}>
              <Typography sx={{ fontSize: "1.6rem", fontWeight: 900, color: "#151715", mb: 1 }}>Producto no encontrado</Typography>
              <Typography sx={{ color: "#6a726c", lineHeight: 1.7 }}>{error}</Typography>
            </Paper>
          ) : (
            <ProductForm mode="edit" initialValues={product} productId={id} />
          )}
        </Container>
      </Box>
    </>
  );
}
