import React from "react";
import { Box, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function LoginLeftContent() {
  const navigate = useNavigate();

  const handleGoToSignIn = () => {
    navigate("/signin");
  };

  return (
    <Box
      sx={{
        position: "relative",
        zIndex: 1,
        pl: { xs: 0, md: 2, lg: 4 },
        pr: { xs: 0, md: 2 },
        order: { xs: 1, md: 1 },
        maxWidth: "560px",
      }}
    >
      <Typography
        component="div"
        sx={{
          fontSize: { xs: "2.25rem", sm: "3.1rem", md: "3.7rem", lg: "4.4rem" },
          lineHeight: 0.98,
          fontWeight: 800,
          color: "#090909",
          letterSpacing: "-0.04em",
          maxWidth: "500px",
          mb: { xs: 2, sm: 3.5, md: 5 },
        }}
      >
        Inicia sesión en tu cuenta de{" "}
        <Typography
          component="span"
          sx={{
            fontSize: "inherit",
            lineHeight: "inherit",
            fontWeight: "inherit",
            color: "#1e8a4e",
            letterSpacing: "inherit",
          }}
        >
          MyFarm
        </Typography>
      </Typography>

      <Typography
        component="div"
        sx={{
          color: "#161616",
          fontSize: { xs: "18px", md: "20px" },
          lineHeight: 1.45,
          maxWidth: "320px",
        }}
      >
        Si no tienes una cuenta, puedes
        <br />
        <Button
          onClick={handleGoToSignIn}
          sx={{
            color: "#166c3b",
            fontSize: "20px",
            fontWeight: 700,
            textTransform: "none",
            p: 0,
            minWidth: "auto",
          }}
        >
          registrarte aquí
        </Button>
      </Typography>
    </Box>
  );
}