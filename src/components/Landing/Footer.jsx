import React from "react";
import {
  Box,
  Typography,
  Grid,
  IconButton,
  Stack,
} from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import LocationPinIcon from '@mui/icons-material/LocationPin';
import LocalPhoneIcon from '@mui/icons-material/LocalPhone';
import EmailIcon from '@mui/icons-material/Email';
import Logo from "../../assets/Logo.webp";

export default function Footer() {
  return (
    <Box
      sx={{
        background: "#1e8a4e",
        pt: 10,
        pb: 4,
        px: { xs: 3, md: 10 },
        borderTop: "1px solid rgba(0,0,0,0.06)",
      }}
    >
      {/* CONTENEDOR CENTRAL */}
      <Box sx={{ maxWidth: 1200, mx: "auto" }}>
        <Grid
          container
          spacing={6}
          alignItems="flex-start"
          justifyContent="space-between"
        >
          {/* LOGO + DESCRIPCIÓN */}
          <Grid item xs={12} md={4}>
            {/* LOGO */}
            <Box
              sx={{
                width: 160,
                height: 50,
                mb: 2,
                display: "flex",
                alignItems: "center",
              }}
            >
              {/* 👉 AQUÍ VA TU LOGO */}
              <img src={Logo} alt="MyFarm" style={{ height: "100%", filter: "brightness(0) invert(1)" }} />

              {/* Placeholder */}
              <Typography fontWeight="bold" fontSize={35} color="#0e4125" ml={1}>
                MyFarm
              </Typography>
            </Box>

            <Typography color="#ffffff" sx={{ maxWidth: 320 }}>
              Plataforma especializada en la comercialización de material
              genético de alta calidad para el sector ganadero.
            </Typography>
          </Grid>

          {/* NAVEGACIÓN */}
          <Grid item xs={6} md={2}>
            <Typography fontWeight="bold" mb={2} color="#0e4125">
              Navegación
            </Typography>

            <Stack spacing={1.2}>
              {["Inicio", "Productos", "Cómo comprar", "Contacto"].map(
                (item, i) => (
                  <Typography
                    key={i}
                    sx={{
                      color: "#ffffff",
                      cursor: "pointer",
                      transition: "0.2s",
                      fontSize: 14,
                      "&:hover": {
                        color: "#7a7a7a",
                      },
                    }}
                  >
                    {item}
                  </Typography>
                )
              )}
            </Stack>
          </Grid>

          {/* CONTACTO */}
          <Grid item xs={6} md={3}>
            <Typography fontWeight="bold" mb={2} color="#0e4125">
              Contacto
            </Typography>

            <Stack spacing={1.2}>
              <Typography color="#ffffff" fontSize={14}>
                <LocationPinIcon sx={{ fontSize: 16, verticalAlign: "middle", mr: 0.5 }} />
                Chiapas, México
              </Typography>
              <Typography color="#ffffff" fontSize={14}>
                <LocalPhoneIcon sx={{ fontSize: 16, verticalAlign: "middle", mr: 0.5 }} />
                +52 961 000 0000
              </Typography>
              <Typography color="#ffffff" fontSize={14}>
                <EmailIcon sx={{ fontSize: 16, verticalAlign: "middle", mr: 0.5 }} />
                contacto@myfarm.com
              </Typography>
            </Stack>
          </Grid>

          {/* REDES */}
          <Grid item xs={12} md={2}>
            <Typography fontWeight="bold" mb={2} color="#0e4125">
              Síguenos
            </Typography>

            <Stack direction="row" spacing={1.5}>
              {[FacebookIcon, InstagramIcon, WhatsAppIcon].map(
                (Icon, i) => (
                  <IconButton
                    key={i}
                    sx={{
                      width: 40,
                      height: 40,
                      background: "#f5f7f6",
                      transition: "0.3s",
                      "&:hover": {
                        background: "#1e8a4e",
                        color: "#fff",
                      },
                    }}
                  >
                    <Icon fontSize="small" />
                  </IconButton>
                )
              )}
            </Stack>
          </Grid>
        </Grid>

        {/* FOOTER BOTTOM */}
        <Box
          sx={{
            mt: 6,
            pt: 3,
            borderTop: "1px solid #0e4125",
            display: "flex",
            justifyContent: "space-between",
            flexDirection: { xs: "column", md: "row" },
            alignItems: "center",
            gap: 2,
          }}
        >
          <Typography color="#ffffff" fontSize={13}>
            © {new Date().getFullYear()} MyFarm. Todos los derechos reservados.
          </Typography>

          <Stack direction="row" spacing={3}>
            {["Privacidad", "Términos", "Cookies"].map((item, i) => (
              <Typography
                key={i}
                sx={{
                  color: "#ffffff",
                  fontSize: 13,
                  cursor: "pointer",
                  "&:hover": {
                    color: "#0e4125",
                  },
                }}
              >
                {item}
              </Typography>
            ))}
          </Stack>
        </Box>
      </Box>
    </Box>
  );
}