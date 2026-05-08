import React, { useEffect, useState } from "react";
import { Box, Button, Chip, Paper, Stack, Typography } from "@mui/material";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";
import { useNavigate } from "react-router-dom";
import StoreNavbar from "../components/Store/StoreNavbar";
import { apiRequest } from "../services/api";
import { resolveImageUrl } from "../utils/media";

export default function FavoritesPage() {
  const navigate = useNavigate();
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadFavorites = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await apiRequest("/favorites");
      setFavorites(data.items || []);
    } catch (err) {
      setError(err.message || "No fue posible cargar tus favoritos");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFavorites();
  }, []);

  const handleRemoveFavorite = async (productId) => {
    try {
      await apiRequest(`/favorites/${productId}`, { method: "DELETE" });
      setFavorites((prev) => prev.filter((item) => Number(item.id) !== Number(productId)));
    } catch (err) {
      setError(err.message || "No fue posible quitar el favorito");
    }
  };

  return (
    <>
      <StoreNavbar />
      <Box sx={{ minHeight: "100vh", backgroundColor: "#f4f5f2", position: "relative", overflowX: "hidden" }}>
        <Box sx={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 12% 18%, rgba(61, 145, 87, 0.10) 0%, rgba(61, 145, 87, 0.04) 18%, transparent 36%), radial-gradient(circle at 88% 12%, rgba(174, 216, 186, 0.45) 0%, rgba(174, 216, 186, 0.16) 22%, transparent 44%)", pointerEvents: "none" }} />

        <Box sx={{ maxWidth: "1280px", mx: "auto", px: { xs: 2, md: 3 }, py: { xs: 4, md: 5 }, position: "relative", zIndex: 1 }}>
          <Paper elevation={0} sx={{ p: { xs: 2.4, md: 3.2 }, borderRadius: "30px", backgroundColor: "rgba(255,255,255,0.92)", border: "1px solid rgba(30, 49, 38, 0.06)", boxShadow: "0 16px 34px rgba(0,0,0,0.045)", mb: 3 }}>
            <Chip label="Mi selección" sx={{ mb: 1.3, borderRadius: "999px", backgroundColor: "#e5f3e8", color: "#239b56", fontWeight: 800 }} />
            <Typography sx={{ fontSize: { xs: "1.9rem", md: "2.35rem" }, fontWeight: 900, letterSpacing: "-0.04em", color: "#111111", lineHeight: 1.03 }}>Favoritos</Typography>
            <Typography sx={{ color: "#66706a", mt: 1, lineHeight: 1.7, maxWidth: 760 }}>Aquí puedes ver los productos que guardaste para revisarlos más tarde.</Typography>
          </Paper>

          {error ? (
            <Paper elevation={0} sx={{ p: 3, borderRadius: "28px", textAlign: "center", mb: 3 }}>
              <Typography sx={{ color: "#b42318", fontWeight: 800 }}>{error}</Typography>
              <Button variant="contained" sx={{ mt: 2, borderRadius: "16px", textTransform: "none", backgroundColor: "#239b56" }} onClick={loadFavorites}>Reintentar</Button>
            </Paper>
          ) : null}

          {!loading && favorites.length === 0 ? (
            <Paper elevation={0} sx={{ p: 4, borderRadius: "30px", backgroundColor: "rgba(255,255,255,0.92)", border: "1px solid rgba(30, 49, 38, 0.06)", boxShadow: "0 16px 34px rgba(0,0,0,0.045)", textAlign: "center" }}>
              <FavoriteRoundedIcon sx={{ fontSize: 48, color: "#239b56", mb: 1.5 }} />
              <Typography sx={{ fontSize: "1.5rem", fontWeight: 900, color: "#151715", mb: 1 }}>No tienes favoritos aún</Typography>
              <Typography sx={{ color: "#6a726c", lineHeight: 1.7, maxWidth: 520, mx: "auto", mb: 3 }}>Guarda productos desde la ficha de detalle para consultarlos después.</Typography>
              <Button variant="contained" onClick={() => navigate("/store")} sx={{ height: 52, px: 3.2, borderRadius: "18px", textTransform: "none", fontWeight: 800, backgroundColor: "#239b56", "&:hover": { backgroundColor: "#1f874a" } }}>Ir al catálogo</Button>
            </Paper>
          ) : (
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(2, minmax(0, 1fr))" }, gap: 2.4 }}>
              {favorites.map((product) => (
                <Paper key={product.id} elevation={0} sx={{ p: 2.2, borderRadius: "28px", backgroundColor: "rgba(255,255,255,0.92)", border: "1px solid rgba(30, 49, 38, 0.06)", boxShadow: "0 16px 34px rgba(0,0,0,0.045)" }}>
                  <Stack spacing={2}>
                    <Box sx={{ width: "100%", height: { xs: 200, sm: 240 }, borderRadius: "22px", overflow: "hidden", backgroundColor: "#edf5ef" }}>
                      <Box component="img" src={resolveImageUrl(product.image)} alt={product.name} sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                    </Box>

                    <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
                      <Chip label={product.typeMaterial} sx={chipGreenSx} />
                      <Chip label={product.origin} sx={chipGraySx} />
                      <Chip label={product.availability} sx={chipLightSx} />
                    </Stack>

                    <Box>
                      <Typography sx={{ fontSize: { xs: "1.35rem", sm: "1.8rem" }, lineHeight: 1.05, fontWeight: 900, letterSpacing: "-0.03em", color: "#111111", mb: 0.5 }}>{product.name}</Typography>
                      <Typography sx={{ color: "#239b56", fontWeight: 800, fontSize: "1rem", mb: 1 }}>{product.breed}</Typography>
                      <Typography sx={{ color: "#5d645f", lineHeight: 1.75, fontSize: "0.95rem" }}>{product.description}</Typography>
                    </Box>

                    <Paper elevation={0} sx={{ p: 1.8, borderRadius: "20px", backgroundColor: "#f7faf8" }}>
                      <Typography sx={{ color: "#758079", fontSize: "0.82rem", mb: 0.3 }}>Precio base</Typography>
                      <Typography sx={{ fontSize: { xs: "1.35rem", sm: "1.6rem" }, fontWeight: 900, lineHeight: 1.05, color: "#239b56" }}>${Number(product.price || 0).toLocaleString("es-MX")} MXN</Typography>
                    </Paper>

                    <Stack direction={{ xs: "column", sm: "row" }} spacing={1.2}>
                      <Button variant="contained" startIcon={<VisibilityRoundedIcon />} onClick={() => navigate(`/producto/${product.id}`)} sx={primaryButtonSx}>Ver producto</Button>
                      <Button variant="outlined" startIcon={<DeleteOutlineRoundedIcon />} onClick={() => handleRemoveFavorite(product.id)} sx={secondaryButtonSx}>Quitar</Button>
                    </Stack>
                  </Stack>
                </Paper>
              ))}
            </Box>
          )}
        </Box>
      </Box>
    </>
  );
}

const chipGreenSx = { borderRadius: "999px", backgroundColor: "#e5f3e8", color: "#239b56", fontWeight: 800 };
const chipGraySx = { borderRadius: "999px", backgroundColor: "#f3f4f6", color: "#4f5a53", fontWeight: 700 };
const chipLightSx = { borderRadius: "999px", backgroundColor: "#eef7f0", color: "#239b56", fontWeight: 800 };
const primaryButtonSx = { height: { xs: 44, sm: 46 }, width: { xs: "100%", sm: "auto" }, borderRadius: "15px", textTransform: "none", fontWeight: 800, backgroundColor: "#239b56", "&:hover": { backgroundColor: "#1f874a" } };
const secondaryButtonSx = { height: { xs: 44, sm: 46 }, width: { xs: "100%", sm: "auto" }, borderRadius: "15px", textTransform: "none", fontWeight: 800, color: "#239b56", borderColor: "rgba(35, 155, 86, 0.28)", backgroundColor: "rgba(255,255,255,0.72)", "&:hover": { borderColor: "#239b56", backgroundColor: "#eef7f0" } };
