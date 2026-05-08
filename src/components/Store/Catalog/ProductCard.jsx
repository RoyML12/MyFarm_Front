import React from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Stack,
  Typography,
} from "@mui/material";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import { useNavigate } from "react-router-dom";
import { resolveImageUrl } from "../../../utils/media";

export default function ProductCard({ product }) {
  const navigate = useNavigate();
  const availabilityColors = getAvailabilityColors(product.availability);

  return (
    <Card
      sx={{
        height: "100%",
        minWidth: 0,
        borderRadius: { xs: "24px", sm: "30px" },
        overflow: "hidden",
        backgroundColor: "rgba(255,255,255,0.92)",
        backdropFilter: "blur(8px)",
        border: "1px solid rgba(30, 49, 38, 0.06)",
        boxShadow: "0 16px 34px rgba(0,0,0,0.05)",
        transition: "all 0.25s ease",
        "&:hover": {
          transform: "translateY(-8px)",
          boxShadow: "0 22px 44px rgba(0,0,0,0.08)",
        },
      }}
    >
      <Box sx={{ p: 1.2, pb: 0 }}>
        <CardMedia
          component="img"
          image={resolveImageUrl(product.image)}
          alt={product.name}
          sx={{
            height: { xs: 200, sm: 230 },
            borderRadius: { xs: "20px", sm: "24px" },
            objectFit: "cover",
            backgroundColor: "#edf5ef",
          }}
        />
      </Box>

      <CardContent sx={{ px: { xs: 2, sm: 2.4 }, pb: { xs: 2, sm: 2.4 } }}>
        <Stack
          direction="row"
          spacing={1}
          useFlexGap
          flexWrap="wrap"
          alignItems="center"
          sx={{ mb: 1.4 }}
        >
          <Chip
            label={product.typeMaterial}
            sx={{
              height: 32,
              borderRadius: "999px",
              backgroundColor: "#e5f3e8",
              color: "#239b56",
              fontWeight: 800,
            }}
          />

          <Chip
            label={product.origin}
            sx={{
              height: 32,
              borderRadius: "999px",
              backgroundColor: "#f3f4f6",
              color: "#4f5a53",
              fontWeight: 700,
            }}
          />

          <Chip
            label={product.availability}
            sx={{
              height: 32,
              borderRadius: "999px",
              backgroundColor: availabilityColors.bg,
              color: availabilityColors.color,
              fontWeight: 800,
            }}
          />
        </Stack>

        <Typography
          sx={{
            fontSize: { xs: "1.12rem", sm: "1.28rem" },
            lineHeight: 1.2,
            fontWeight: 900,
            letterSpacing: "-0.02em",
            color: "#121412",
            mb: 0.4,
            overflowWrap: "anywhere",
          }}
        >
          {product.name}
        </Typography>

        <Typography
          sx={{
            color: "#239b56",
            fontWeight: 800,
            fontSize: "1rem",
            mb: 1.3,
          }}
        >
          {product.breed}
        </Typography>

        <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1.1 }}>
          <LocationOnOutlinedIcon sx={{ fontSize: 18, color: "#7b867f" }} />
          <Typography sx={{ color: "#646d67", fontSize: "0.95rem" }}>
            {product.location}
          </Typography>
        </Stack>

        <Typography
          sx={{
            color: "#7a837d",
            fontSize: "0.88rem",
            mb: 0.3,
          }}
        >
          Vendedor
        </Typography>

        <Typography
          sx={{
            color: "#1a1d1a",
            fontWeight: 800,
            mb: 1.6,
          }}
        >
          {product.seller}
        </Typography>

        <Stack
          direction="row"
          spacing={1}
          useFlexGap
          flexWrap="wrap"
          sx={{ mb: 2 }}
        >
          {(product.certifications || []).map((item) => (
            <Chip
              key={item}
              label={item}
              size="small"
              sx={{
                borderRadius: "999px",
                backgroundColor: "#f5f7f6",
                color: "#56615a",
                fontWeight: 700,
              }}
            />
          ))}
        </Stack>

        <Box
          sx={{
            p: 2,
            borderRadius: "22px",
            background:
              "linear-gradient(135deg, rgba(229,243,232,0.9) 0%, rgba(245,250,246,1) 100%)",
            mb: 2,
          }}
        >
          <Typography
            sx={{
              color: "#758079",
              fontSize: "0.84rem",
              mb: 0.35,
            }}
          >
            Precio base
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: "1.35rem", sm: "1.58rem" },
              fontWeight: 900,
              lineHeight: 1.05,
              color: "#239b56",
              letterSpacing: "-0.02em",
            }}
          >
            ${Number(product.price || 0).toLocaleString("es-MX")} MXN
          </Typography>
        </Box>

        <Button
          fullWidth
          variant="contained"
          onClick={() => navigate(`/producto/${product.id}`)}
          sx={{
            height: { xs: 50, sm: 54 },
            borderRadius: "18px",
            textTransform: "none",
            fontWeight: 800,
            fontSize: "1rem",
            backgroundColor: "#239b56",
            boxShadow: "0 12px 26px rgba(35, 155, 86, 0.18)",
            "&:hover": {
              backgroundColor: "#1f874a",
            },
          }}
        >
          Ver producto
        </Button>
      </CardContent>
    </Card>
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
