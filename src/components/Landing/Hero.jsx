import React, { useEffect, useState } from "react";
import { Box, Typography, Button, Container } from "@mui/material";
import cow from "../../assets/vaca_hero.webp";

const HeroApple = () => {
  const [loaded, setLoaded] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 200);

    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <Box
      sx={{
        position: "relative",
        minHeight: { xs: "auto", md: "100vh" },
        display: "flex",
        alignItems: "center",
        overflowX: "hidden",
        pt: { xs: 12, md: 0 },
        pb: { xs: 6, md: 0 },
        background:
          "linear-gradient(180deg, #ffffff 0%, #f5f5f5 100%)",
      }}
    >
      {/* Fondo blur */}
      <Box
        sx={{
          position: "absolute",
          width: { xs: "360px", md: "600px" },
          height: { xs: "360px", md: "600px" },
          background: "#1e8a4e",
          filter: "blur(120px)",
          opacity: 0.2,
          top: "-100px",
          right: "-100px",
          zIndex: 0,
        }}
      />

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 2 }}>
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            alignItems: "center",
            justifyContent: "space-between",
            gap: { xs: 3, md: 4 },
          }}
        >
          {/* Texto */}
          <Box
            sx={{
              maxWidth: 520,
              textAlign: { xs: "center", md: "left" },
              transform: loaded ? "translateY(0)" : "translateY(40px)",
              opacity: loaded ? 1 : 0,
              transition: "all 0.8s ease",
            }}
          >
            <Typography
              sx={{
                color: "#1e8a4e",
                fontWeight: 600,
                mb: 2,
                letterSpacing: 1,
              }}
            >
              ECOSISTEMA DIGITAL GANADERO
            </Typography>

            <Typography
              variant="h2"
              sx={{
                fontWeight: 900,
                fontSize: { xs: "2.35rem", sm: "3.2rem", md: "3.75rem" },
                lineHeight: 1.08,
                mb: 2,
              }}
            >
              Del rancho físico al{" "}
              <span style={{ color: "#1e8a4e" }}>
                rancho digital.
              </span>
            </Typography>

            <Typography
              sx={{
                color: "#555",
                mb: 4,
                fontSize: { xs: "1rem", md: "18px" },
              }}
            >
              Conecta criadores de elite con productores globales,
              comercializa genética bovina sin intermediarios.
            </Typography>

            <Button
              variant="contained"
              sx={{
                backgroundColor: "#1e8a4e",
                width: { xs: "100%", sm: "auto" },
                px: 5,
                py: 1.5,
                fontWeight: "bold",
                borderRadius: "12px",
                boxShadow: "0 10px 30px rgba(30,138,78,0.4)",
                "&:hover": {
                  backgroundColor: "#166c3b",
                  transform: "translateY(-2px)",
                },
              }}
            >
              Comenzar ahora
            </Button>
          </Box>

          {/* Imagen */}
          <Box
            sx={{
              transform: `translateY(${scrollY * 0.15}px) scale(${
                loaded ? 1 : 0.9
              })`,
              opacity: loaded ? 1 : 0,
              transition: "all 1s ease",
            }}
          >
            <img
              src={cow}
              alt="cow"
              style={{
                width: "100%",
                maxWidth: "500px",
              }}
            />
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default HeroApple;