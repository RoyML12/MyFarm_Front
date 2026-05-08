import React from "react";
import { Box, Typography, Grid, Card, CardContent } from "@mui/material";
import { motion } from "framer-motion";

import semen from "../../assets/semen.webp";
import ovocitos from "../../assets/ovocito.webp";
import embriones from "../../assets/embrion.webp";

const products = [
  {
    title: "Semen",
    description:
      "Pajillas de semen certificado de sementales de registro. Disponible refrigerado o congelado, con garantía de viabilidad.",
    image: semen,
  },
  {
    title: "Ovocitos",
    description:
      "Ovocitos de donadoras de alta genética, listos para fertilización in vitro. Trazabilidad completa garantizada.",
    image: ovocitos,
  },
  {
    title: "Embriones",
    description:
      "Embriones frescos y vitrificados de las mejores líneas genéticas. Enviados con protocolo criogénico certificado.",
    image: embriones,
  },
];

export default function ProductsSection() {
  return (
    <Box
        sx={{
            py: { xs: 8, md: 12 },
            px: 3,
            background: "#ffffff",
            color: "#111",
        }}
        >
      {/* Título */}
      <Typography
        variant="h3"
        textAlign="center"
        fontWeight="bold"
        mb={8}
        sx={{
          letterSpacing: 2,
          color: "#1e8a4e",
        }}
      >
        PRODUCTOS
      </Typography>

      {/* Grid */}
      <Grid container spacing={4} justifyContent="center">
        {products.map((product, index) => (
          <Grid item xs={12} md={4} key={index}>
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <Card
                sx={{
                    position: "relative",
                    borderRadius: "16px",
                    minHeight: 260,
                    maxWidth: 320,
                    margin: "50px auto",
                    overflow: "visible",
                    background: "#f0f0f0",
                    border: "1px solid rgba(0,0,0,0.05)",
                    transition: "0.25s",
                    "&:hover": {
                    transform: "translateY(-6px)",
                    boxShadow: "0 15px 40px rgba(0,0,0,0.12)",
                    },
                }}
                >
                {/* Imagen */}
                <Box
                    component="img"
                    src={product.image}
                    alt={product.title}
                    sx={{
                    position: "absolute",
                    top: "-45px",
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: 85,
                    height: 85,
                    objectFit: "contain",
                    }}
                />

                {/* Contenido */}
                <CardContent sx={{ pt: 7, px: 2.5, pb: 3, textAlign: "center" }}>
                    <Typography
                    variant="h6"
                    fontWeight="bold"
                    color="#1e8a4e"
                    gutterBottom
                    >
                    {product.title}
                    </Typography>

                    <Typography
                    variant="body2"
                    color="#666"
                    sx={{ lineHeight: 1.5 }}
                    >
                    {product.description}
                    </Typography>
                </CardContent>
                </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}