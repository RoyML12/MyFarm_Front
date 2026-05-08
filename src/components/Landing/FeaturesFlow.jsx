import React, { useEffect, useRef, useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  useMediaQuery,
} from "@mui/material";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

import img1 from "../../assets/catalogo.webp";
import img2 from "../../assets/soporte.webp";
import img3 from "../../assets/pagos.webp";
import img4 from "../../assets/envios.webp";

const features = [
  {
    title: "CATÁLOGO GENÉTICO DIGITAL",
    description:
      "Explora miles de animales con ficha completa: pedigree, EPDs, fotos y videos desde cualquier dispositivo.",
    image: img1,
  },
  {
    title: "GARANTÍA Y SOPORTE",
    description:
      "Acompañamiento post-venta, resolución de disputas y soporte técnico especializado en ganadería.",
    image: img2,
  },
  {
    title: "PAGOS SEGUROS",
    description:
      "Tu dinero está protegido. El pago se libera al criador solo cuando confirmas la recepción del material.",
    image: img3,
  },
  {
    title: "ENVÍOS CERTIFICADOS",
    description:
      "Gestión completa del transporte criogénico con monitoreo GPS y documentación zoosanitaria incluida.",
    image: img4,
  },
];

const FeaturesFlowFinal = () => {
  const isMobile = useMediaQuery("(max-width:900px)");
  const ref = useRef();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.25 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <Box
      ref={ref}
      sx={{
        py: { xs: 6, md: 10 },
        px: { xs: 2, md: 6 },
        background: "#ffffff",
      }}
    >
      <Box sx={{ maxWidth: "1200px", mx: "auto", position: "relative" }}>
        
        {/* CURVA DESKTOP */}
        {!isMobile && (
          <svg
            width="100%"
            height="100"
            viewBox="0 0 1200 100"
            style={{
              position: "absolute",
              top: 55,
              left: 0,
            }}
          >
            <path
              d="M0 50 C150 30, 300 70, 450 50 S750 30, 900 50 S1050 70, 1200 50"
              stroke="#d0d0d0"
              strokeWidth="2"
              fill="none"
            />
          </svg>
        )}

        {/* GRID */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "repeat(4, 1fr)",
            },
            gap: { xs: 6, md: 5 },
            position: "relative",
            zIndex: 2,
            
          }}
        >
          {features.map((item, i) => (
            <Box
              key={i}
              sx={{
                display: isMobile ? "flex" : "block",
                gap: isMobile ? 2 : 0,
                opacity: visible ? 1 : 0,
                transform: visible
                  ? "translateY(0)"
                  : "translateY(30px)",
                transition: `all 0.6s ease ${i * 0.2}s`,
                
              }}
            >
              {/* MOBILE LINEA */}
              {isMobile && (
                <Box
                  sx={{
                    position: "absolute",
                    left: 6,
                    top: 0,
                    bottom: 0,
                    width: "2px",
                    background:
                      "repeating-linear-gradient(to bottom, #ccc 0px, #ccc 4px, transparent 4px, transparent 8px)",
                  }}
                />
              )}

              {/* PUNTO MOBILE */}
              {isMobile && (
                <Box sx={{ position: "relative", zIndex: 2 }}>
                  <Box
                    sx={{
                      width: 10,
                      height: 10,
                      background: "#1e8a4e",
                      borderRadius: "50%",
                      mt: 1,
                    }}
                  />
                </Box>
              )}

              <Box sx={{ width: "100%" }}>
                {/* TITULO */}
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: isMobile
                      ? "flex-start"
                      : "center",
                    gap: 1,
                    mb: 1.5,
                    
                  }}
                >
                  <Typography
                    sx={{
                      fontWeight: 600,
                      fontSize: "13px",
                      letterSpacing: "0.5px",
                    }}
                  >
                    {item.title}
                  </Typography>

                  {!isMobile && (
                    <ArrowForwardIosIcon sx={{ fontSize: 14 }} />
                  )}
                </Box>

                {/* DESKTOP PUNTO */}
                {!isMobile && (
                  <>
                    <Box
                      sx={{
                        width: 10,
                        height: 10,
                        background: "#1e8a4e",
                        borderRadius: "50%",
                        mx: "auto",
                        mb: 1,
                      }}
                    />

                    <Box
                      sx={{
                        width: "2px",
                        height: "100px",
                        background:
                          "repeating-linear-gradient(to bottom, #ccc 0px, #ccc 4px, transparent 4px, transparent 8px)",
                        mx: "auto",
                      }}
                    />
                  </>
                )}

                {/* CARD */}
                <Card
                  sx={{
                    mt: 1.5,
                    borderRadius: "18px",
                    p: 2,
                    minHeight: "230px",
                    background: "#f0f0f0",
                    boxShadow: "none",
                    transition: "0.25s",
                    "&:hover": {
                    transform: "translateY(-6px)",
                    boxShadow: "0 15px 40px rgba(0,0,0,0.12)",
                  }}
                }
                >
                  <CardContent>
                    <Typography
                      sx={{
                        fontSize: "13px",
                        color: "#666",
                        lineHeight: 1.5,
                        mb: 2.5,
                      }}
                    >
                      {item.description}
                    </Typography>

                    <Box
                      component="img"
                      src={item.image}
                      alt=""
                      sx={{
                        width: {
                          xs: "100px",
                          md: "120px",
                        },
                        mx: isMobile ? 0 : "auto",
                        display: "block",
                      }}
                    />
                  </CardContent>
                </Card>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default FeaturesFlowFinal;