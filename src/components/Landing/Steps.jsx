import React from "react";
import { Box, Typography } from "@mui/material";
import { motion } from "framer-motion";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";

const steps = [
  {
    icon: <PersonOutlineIcon sx={{ fontSize: 40 }} />,
    title: "Crea tu Perfil",
    description: "Regístrate como comprador o vendedor.",
  },
  {
    icon: <Inventory2OutlinedIcon sx={{ fontSize: 40 }} />,
    title: "Explora el Catálogo",
    description: "Filtra por genética, raza y región.",
  },
  {
    icon: <ChatBubbleOutlineIcon sx={{ fontSize: 40 }} />,
    title: "Negocia Directo",
    description: "Habla directamente con el criador.",
  },
  {
    icon: <LocalShippingOutlinedIcon sx={{ fontSize: 40 }} />,
    title: "Recibe con Confianza",
    description: "Seguimiento en tiempo real.",
  },
];

export default function HowItWorksFinal() {
  return (
    <Box
      sx={{
        py: 14,
        px: 6,
        background: "#eaeaeabc",
        color: "#fff",
        textAlign: "center",
      }}
    >
      {/* TÍTULO */}
      <Typography variant="h4" fontWeight="bold" mb={10} color="#1e8a4e" sx={{ WebkitTextStroke: "0.5px #0e4125",fontWeight: 700, }}>
        ¿Cómo funciona MyFarm?
      </Typography>

      <Box
        sx={{
          position: "relative",
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: "center",
          justifyContent: "space-between",
          gap: { xs: 8, md: 0 },
        }}
      >
        {/* LÍNEA DESKTOP */}
        <Box
          sx={{
            position: "absolute",
            top: 45,
            left: 0,
            right: 0,
            height: "3px",
            background: "#1e8a4e",
            display: { xs: "none", md: "block" },
          }}
        />

        {/* LÍNEA MOBILE */}
        <Box
          sx={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: "50%",
            transform: "translateX(-50%)",
            width: "3px",
            background: "#fffff",
            display: { xs: "block", md: "none" },
          }}
        />

        {steps.map((step, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }} // 🔥 FIX PRINCIPAL
            transition={{
              duration: 0.6,
              ease: "easeOut",
              delay: index * 0.15,
            }}
            style={{
              width: "100%",
              maxWidth: 260,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              position: "relative",
              zIndex: 2,
            }}
          >
            {/* ICONO */}
            <Box
              sx={{
                width: 70,
                height: 70,
                color: "#1e8a4e",
                borderRadius: "50%",
                background:
                  "#ebebeb",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mb: 3,
                boxShadow: "0 0 25px #1e8a4e",
                transition: "0.3s",
                "&:hover": {
                  transform: "scale(1.1)",
                },
              }}
            >
              {step.icon}
            </Box>

            {/* CARD */}
            <Box
              sx={{
                background: "#1e8a4e",
                backdropFilter: "blur(10px)",
                borderRadius: "5px",
                borderBottomLeftRadius: "50px",
                borderTopRightRadius: "50px",
                p: 3,
                width: "100%",
                textAlign: "center",
                transition: "0.3s",
                boxShadow: "0 8px 30px rgba(108, 108, 108, 0.2)",
                "&:hover": {
                  transform: "translateY(-5px)",
                  background: "1e8a4e",
                },
              }}
            >
              <Typography fontWeight="bold" mb={1}>
                {step.title}
              </Typography>

              <Typography
                variant="body2"
                sx={{ color: "#ffffff" }}
              >
                {step.description}
              </Typography>
            </Box>
          </motion.div>
        ))}
      </Box>
    </Box>
  );
}