import React, { useEffect, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Chip,
  Paper,
  Snackbar,
  Stack,
  Typography,
} from "@mui/material";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import ForumOutlinedIcon from "@mui/icons-material/ForumOutlined";
import FavoriteBorderRoundedIcon from "@mui/icons-material/FavoriteBorderRounded";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import { useNavigate } from "react-router-dom";
import { ApiError, apiRequest } from "../../../services/api";
import { isAuthenticated } from "../../../services/authStorage";
import ContactSellerDialog from "../Messages/ContactSellerDialog";

export default function ProductInfo({ product }) {
  const navigate = useNavigate();
  const [isFavorite, setIsFavorite] = useState(false);
  const [openContact, setOpenContact] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, severity: "success", message: "" });

  useEffect(() => {
    const fetchFavorites = async () => {
      if (!isAuthenticated()) {
        setIsFavorite(false);
        return;
      }

      try {
        const data = await apiRequest("/favorites");
        setIsFavorite(
          (data.items || []).some((item) => Number(item.id) === Number(product.id))
        );
      } catch {
        setIsFavorite(false);
      }
    };

    fetchFavorites();
  }, [product.id]);

  const availabilityColors = getAvailabilityColors(product.availability);

  const requireAuth = () => {
    if (isAuthenticated()) return true;
    navigate("/login", { state: { from: `/producto/${product.id}` } });
    return false;
  };

  const handleToggleFavorite = async () => {
    if (!requireAuth()) return;

    try {
      if (isFavorite) {
        await apiRequest(`/favorites/${product.id}`, { method: "DELETE" });
        setIsFavorite(false);
        setSnackbar({ open: true, severity: "success", message: "Producto quitado de favoritos" });
      } else {
        await apiRequest(`/favorites/${product.id}`, { method: "POST" });
        setIsFavorite(true);
        setSnackbar({ open: true, severity: "success", message: "Producto agregado a favoritos" });
      }
    } catch (error) {
      setSnackbar({
        open: true,
        severity: "error",
        message: error.message || "No fue posible actualizar favoritos",
      });
    }
  };

  const handleOpenContact = () => {
    if (!requireAuth()) return;
    setOpenContact(true);
  };

  return (
    <>
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2.2, md: 3 },
          borderRadius: "30px",
          backgroundColor: "rgba(255,255,255,0.92)",
          border: "1px solid rgba(30, 49, 38, 0.06)",
          boxShadow: "0 16px 34px rgba(0,0,0,0.045)",
        }}
      >
        <Stack spacing={2.3}>
          <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
            <Chip
              label={product.typeMaterial}
              sx={{
                backgroundColor: "#e5f3e8",
                color: "#239b56",
                fontWeight: 800,
                borderRadius: "999px",
              }}
            />

            <Chip
              label={product.origin}
              sx={{
                backgroundColor: "#f3f4f6",
                color: "#4f5a53",
                fontWeight: 700,
                borderRadius: "999px",
              }}
            />

            <Chip
              label={product.availability}
              sx={{
                backgroundColor: availabilityColors.bg,
                color: availabilityColors.color,
                fontWeight: 800,
                borderRadius: "999px",
              }}
            />
          </Stack>

          <Box>
            <Typography
              sx={{
                fontSize: { xs: "1.65rem", sm: "2rem", md: "2.7rem" },
                lineHeight: 1,
                fontWeight: 900,
                letterSpacing: "-0.04em",
                color: "#111111",
                mb: 1,
              }}
            >
              {product.name}
            </Typography>

            <Typography
              sx={{
                color: "#239b56",
                fontWeight: 800,
                fontSize: "1.08rem",
              }}
            >
              {product.breed}
            </Typography>
          </Box>

          <Stack spacing={1.2}>
            <Stack direction="row" spacing={1.2} alignItems="center">
              <LocationOnOutlinedIcon sx={{ color: "#7b867f", fontSize: 20 }} />
              <Typography sx={{ color: "#616964" }}>{product.location}</Typography>
            </Stack>

            <Stack direction="row" spacing={1.2} alignItems="center">
              <Inventory2OutlinedIcon sx={{ color: "#7b867f", fontSize: 20 }} />
              <Typography sx={{ color: "#616964" }}>
                {product.availability}
              </Typography>
            </Stack>
          </Stack>

          <Paper
            elevation={0}
            sx={{
              p: 2.2,
              borderRadius: "22px",
              background:
                "linear-gradient(135deg, rgba(229,243,232,0.9) 0%, rgba(245,250,246,1) 100%)",
            }}
          >
            <Typography sx={{ color: "#758079", fontSize: "0.88rem", mb: 0.4 }}>
              Precio base
            </Typography>

            <Typography
              sx={{
                fontSize: { xs: "1.65rem", sm: "1.9rem", md: "2.2rem" },
                fontWeight: 900,
                lineHeight: 1.05,
                color: "#239b56",
                letterSpacing: "-0.03em",
              }}
            >
              ${Number(product.price || 0).toLocaleString("es-MX")} MXN
            </Typography>
          </Paper>

          <Typography sx={{ color: "#5d645f", lineHeight: 1.8, fontSize: "0.98rem" }}>
            {product.description}
          </Typography>

          <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
            <Button
              fullWidth
              variant="contained"
              startIcon={<ForumOutlinedIcon />}
              onClick={handleOpenContact}
              sx={{
                height: { xs: 50, sm: 54 },
                borderRadius: "18px",
                textTransform: "none",
                fontWeight: 800,
                fontSize: "0.98rem",
                backgroundColor: "#239b56",
                boxShadow: "0 12px 26px rgba(35, 155, 86, 0.18)",
                "&:hover": {
                  backgroundColor: "#1f874a",
                },
              }}
            >
              Contactar vendedor
            </Button>

            <Button
              fullWidth
              variant="outlined"
              startIcon={isFavorite ? <FavoriteRoundedIcon /> : <FavoriteBorderRoundedIcon />}
              onClick={handleToggleFavorite}
              sx={{
                height: { xs: 50, sm: 54 },
                borderRadius: "18px",
                textTransform: "none",
                fontWeight: 800,
                fontSize: "0.98rem",
                color: "#239b56",
                borderColor: "rgba(35, 155, 86, 0.28)",
                backgroundColor: isFavorite ? "#eef7f0" : "rgba(255,255,255,0.72)",
                "&:hover": {
                  borderColor: "#239b56",
                  backgroundColor: "#eef7f0",
                },
              }}
            >
              {isFavorite ? "Guardado" : "Guardar"}
            </Button>
          </Stack>
        </Stack>
      </Paper>

      <ContactSellerDialog
        open={openContact}
        onClose={() => setOpenContact(false)}
        product={product}
      />

      <Snackbar
        open={snackbar.open}
        autoHideDuration={1800}
        onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert severity={snackbar.severity} variant="filled" sx={{ borderRadius: "14px" }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
}

function getAvailabilityColors(status) {
  if (status === "Disponible") {
    return { bg: "#e8f7ec", color: "#239b56" };
  }

  if (status === "Bajo pedido") {
    return { bg: "#fff4df", color: "#b7791f" };
  }

  return { bg: "#f3f4f6", color: "#6b7280" };
}
