import React from "react";
import { Box, Typography, Stack } from "@mui/material";
import { motion } from "framer-motion";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

const steps = [
  "Crea tu cuenta y completa tu perfil de comprador.",
  "Explora el catálogo y selecciona el material genético de tu interés.",
  "Negocia directamente con el criador y confirma tu pedido.",
  "Realiza tu pago seguro y recibe tu material con seguimiento en tiempo real.",
];

export default function HowToBuy() {
  return (
    <Box
      sx={{
        py: { xs: 10, md: 14 },
        px: 3,
        background: "#ffffff",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decoración suave */}
      

      {/* Título */}
      <Typography
        variant="h3"
        textAlign="center"
        fontWeight="bold"
        mb={2}
        color="#111"
      >
        ¿Como comprar?
      </Typography>

      <Typography
        textAlign="center"
        color="#666"
        mb={8}
        sx={{ maxWidth: 500, mx: "auto" }}
      >
        Sigue estos simples pasos para adquirir material genético de alta calidad
      </Typography>

      {/* Steps */}
      <Stack spacing={4} alignItems="center">
        {steps.map((step, index) => (
          <React.Fragment key={index}>
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              style={{ width: "100%", display: "flex", justifyContent: "center" }}
            >
              <Box
                sx={{
                  maxWidth: 600,
                  width: "100%",
                  textAlign: "center",
                  px: 3,
                  py: 3,
                  borderRadius: "16px",
                  background: "#f9fafb",
                  border: "1px solid rgba(0,0,0,0.05)",
                  transition: "0.3s",
                  "&:hover": {
                    background: "#ffffff",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
                  },
                }}
              >
                <Typography
                  variant="body1"
                  color="#333"
                  sx={{ lineHeight: 1.6 }}
                >
                  {step}
                </Typography>
              </Box>
            </motion.div>

            {/* Flecha */}
            {index < steps.length - 1 && (
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <KeyboardArrowDownIcon
                  sx={{ fontSize: 30, color: "#1e8a4e" }}
                />
              </motion.div>
            )}
          </React.Fragment>
        ))}
      </Stack>
    </Box>
  );
}