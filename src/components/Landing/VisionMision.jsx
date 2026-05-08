import React from "react";
import { Box, Typography, useTheme, useMediaQuery } from "@mui/material";
import { motion } from "framer-motion";

// 👇 IMPORTA TU IMAGEN
import farmerImg from "../../assets/farmer.webp";

const VisionMisionPremium = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "50vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: { xs: 3, md: 8 },
        py: { xs: 8, md: 12 },
        background: "#ffffff",
      }}
    >
      <Box
        sx={{
          maxWidth: "1200px",
          width: "100%",
          display: "flex",
          flexDirection: isMobile ? "column-reverse" : "row",
          alignItems: "center",
          gap: { xs: 6, md: 12 },
        }}
      >
        {/* 🧠 TEXTO */}
        <Box
          sx={{
            flex: 1,
            textAlign: { xs: "center", md: "left" },
          }}
        >
          {/* VISIÓN */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Typography
              sx={{
                fontSize: { xs: "2rem", md: "2.8rem" },
                fontWeight: 800,
                mb: 2,
                color: "#0e4125",
                letterSpacing: "-0.5px",
              }}
            >
              Visión
            </Typography>

            <Typography
              sx={{
                fontSize: { xs: "1rem", md: "1.1rem" },
                color: "#6b7280",
                lineHeight: 1.7,
                mb: 5,
                maxWidth: "520px",
                mx: { xs: "auto", md: 0 },
              }}
            >
              Ser el ecosistema digital ganadero líder en Latinoamérica,
              transformando la comercialización de material genético bovino y
              elevando la productividad del campo desde Chiapas al mundo.
            </Typography>
          </motion.div>

          {/* MISIÓN */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Typography
              sx={{
                fontSize: { xs: "2rem", md: "2.8rem" },
                fontWeight: 800,
                mb: 2,
                color: "#0e4125",
                letterSpacing: "-0.5px",
              }}
            >
              Misión
            </Typography>

            <Typography
              sx={{
                fontSize: { xs: "1rem", md: "1.1rem" },
                color: "#6b7280",
                lineHeight: 1.7,
                maxWidth: "520px",
                mx: { xs: "auto", md: 0 },
              }}
            >
              Democratizar el acceso a la genética bovina de élite en México y
              Latinoamérica, conectando criadores y productores a través de
              tecnología confiable, transparente y accesible para todos los
              ganaderos.
            </Typography>
          </motion.div>
        </Box>

        {/* 🧑‍🌾 IMAGEN */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          style={{
            flex: 1,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Box
              component="img"
              src={farmerImg}
              alt="Ganadero"
              sx={{
                width: { xs: "75%", sm: "60%", md: "100%" },
                maxWidth: "420px",
                objectFit: "contain",
                filter: "drop-shadow(0px 20px 30px rgba(0,0,0,0.12))",
              }}
            />
          </motion.div>
        </motion.div>
      </Box>
    </Box>
  );
};

export default VisionMisionPremium;