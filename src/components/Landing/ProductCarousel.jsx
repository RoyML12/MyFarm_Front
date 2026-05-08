import React, { useRef } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Rating,
  useMediaQuery,
  IconButton,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { ArrowBackIos, ArrowForwardIos } from "@mui/icons-material";

/* 👉 IMPORTA TUS IMÁGENES AQUÍ */
import brahman from "../../assets/Braman.webp";
import gyr from "../../assets/gyr.webp";
import angus from "../../assets/angus.webp";

const products = [
  {
    id: 1,
    title: "Toro Brahman Reproductor",
    price: 50,
    type: "/semen",
    location: "Ocosingo, Chiapas",
    description:
      "Macho entero de 4 años, 650 kg, excelente conformación.",
    image: brahman,
    badge: "🔥 Top genética",
  },
  {
    id: 2,
    title: "Vaca Gyr Lechera",
    price: 50,
    type: "/ovocitos",
    location: "Villaflores, Chiapas",
    description:
      "Hembra multípara con excelente producción láctea.",
    image: gyr,
    badge: "⭐ Más vendido",
  },
  {
    id: 3,
    title: "Toro Angus Premium",
    price: 80,
    type: "/semen",
    location: "Tuxtla, Chiapas",
    description:
      "Alta genética para producción cárnica.",
    image: angus,
    badge: "🧬 Genética elite",
  },
];

export default function MarketplaceSection() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const scrollRef = useRef();

  const scroll = (direction) => {
    const { current } = scrollRef;
    if (!current) return;

    current.scrollBy({
      left: direction === "left" ? -300 : 300,
      behavior: "smooth",
    });
  };

  return (
    <Box
      sx={{
        py: 10,
        px: { xs: 2, md: 8 },
        background: "#f8faf9",
      }}
    >
      <Typography
        variant="h4"
        fontWeight="bold"
        textAlign="center"
        mb={6}
      >
        Genética destacada
      </Typography>

      {/* MOBILE */}
      {isMobile ? (
        <Box sx={{ position: "relative" }}>
          <IconButton
            onClick={() => scroll("left")}
            sx={{
              position: "absolute",
              left: 0,
              top: "40%",
              zIndex: 2,
              background: "#fff",
              boxShadow: 2,
            }}
          >
            <ArrowBackIos />
          </IconButton>

          <IconButton
            onClick={() => scroll("right")}
            sx={{
              position: "absolute",
              right: 0,
              top: "40%",
              zIndex: 2,
              background: "#fff",
              boxShadow: 2,
            }}
          >
            <ArrowForwardIos />
          </IconButton>

          <Box
            ref={scrollRef}
            sx={{
              display: "flex",
              gap: 3,
              overflowX: "auto",
              scrollSnapType: "x mandatory",
              "&::-webkit-scrollbar": { display: "none" },
            }}
          >
            {products.map((item) => (
              <ProductCard key={item.id} item={item} mobile />
            ))}
          </Box>
        </Box>
      ) : (
        /* DESKTOP GRID */
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 4,
          }}
        >
          {products.map((item) => (
            <ProductCard key={item.id} item={item} />
          ))}
        </Box>
      )}
    </Box>
  );
}

/* 🔥 CARD COMPONENT */
function ProductCard({ item, mobile }) {
  return (
    <Card
      sx={{
        position: "relative",
        minWidth: mobile ? 260 : "100%",
        borderRadius: "20px",
        boxShadow: 3,
        overflow: "hidden",
        scrollSnapAlign: "start",
        transition: "0.3s",
        "&:hover": {
          transform: "translateY(-8px)",
          boxShadow: 6,
        },
      }}
    >
      {/* BADGE */}
      <Box
        sx={{
          position: "absolute",
          top: 16,
          left: 16,
          background: "#1e8a4e",
          color: "#fff",
          px: 2,
          py: 0.5,
          borderRadius: "12px",
          fontSize: 12,
          fontWeight: "bold",
          zIndex: 2,
        }}
      >
        {item.badge}
      </Box>

      {/* 🐄 IMAGEN COMPLETA SIN RECORTE */}
      <Box
        sx={{
          height: 220,
          background: "#f5f5f5",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Box
          component="img"
          src={item.image}
          sx={{
            maxHeight: "100%",
            maxWidth: "100%",
            objectFit: "contain",
            transition: "0.4s",
            "&:hover": {
              transform: "scale(1.05)",
            },
          }}
        />
      </Box>

      {/* CONTENIDO */}
      <CardContent>
        <Typography variant="h6" fontWeight="bold">
          ${item.price}
          <Typography
            component="span"
            fontSize={14}
            color="text.secondary"
          >
            {item.type}
          </Typography>
        </Typography>

        <Typography fontWeight="bold" mt={1}>
          {item.title}
        </Typography>

        <Typography variant="body2" color="text.secondary" mt={1}>
          {item.description}
        </Typography>

        <Typography
          variant="caption"
          color="text.secondary"
          display="block"
          mt={1}
        >
          📍 {item.location}
        </Typography>

        <Box mt={2}>
          <Rating value={4} readOnly size="small" />
        </Box>

        <Button
          fullWidth
          variant="contained"
          sx={{
            mt: 3,
            background: "#1e8a4e",
            borderRadius: "12px",
            textTransform: "none",
            fontWeight: "bold",
            "&:hover": {
              background: "#166b3a",
            },
          }}
        >
          Ver detalle
        </Button>
      </CardContent>
    </Card>
  );
}