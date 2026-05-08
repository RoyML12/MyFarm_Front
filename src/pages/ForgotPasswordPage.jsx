import React, { useState } from "react";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Link,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { publicRequest } from "../services/api";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [resetUrl, setResetUrl] = useState("");
  const [resetToken, setResetToken] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");
    setResetUrl("");
    setResetToken("");

    try {
      setLoading(true);
      const data = await publicRequest("/auth/forgot-password", {
        method: "POST",
        body: JSON.stringify({ email: email.trim().toLowerCase() }),
      });

      setSuccess(data?.message || "Solicitud enviada correctamente");
      setResetUrl(data?.resetUrl || "");
      setResetToken(data?.resetToken || "");
    } catch (err) {
      setError(err.message || "No fue posible generar el enlace de recuperación");
    } finally {
      setLoading(false);
    }
  };

  const inputSx = {
    "& .MuiOutlinedInput-root": {
      minHeight: { xs: 52, sm: 58 },
      borderRadius: "12px",
      backgroundColor: "#d2e6d6",
      fontSize: { xs: "1rem", sm: "1.05rem" },
      "& fieldset": { border: "none" },
      "&:hover fieldset": { border: "none" },
      "&.Mui-focused fieldset": { border: "none" },
    },
    "& input:-webkit-autofill": {
      WebkitBoxShadow: "0 0 0 1000px #d2e6d6 inset",
      WebkitTextFillColor: "#111",
      caretColor: "#111",
      borderRadius: "12px",
      transition: "background-color 9999s ease-out 0s",
    },
  };

  return (
    <Box
      sx={{
        minHeight: "100dvh",
        bgcolor: "#f3f3ef",
        display: "grid",
        placeItems: "center",
        px: { xs: 2, sm: 3 },
        py: 4,
        background:
          "radial-gradient(circle at 15% 90%, rgba(169,216,182,0.50), rgba(243,243,239,0) 38%), #f3f3ef",
      }}
    >
      <Card
        elevation={0}
        sx={{
          width: "100%",
          maxWidth: 500,
          borderRadius: "28px",
          background: "rgba(255,255,255,0.90)",
          backdropFilter: "blur(12px)",
          boxShadow: "0 20px 50px rgba(16, 45, 26, 0.12)",
          border: "1px solid rgba(30, 138, 78, 0.10)",
        }}
      >
        <CardContent sx={{ p: { xs: 2.4, sm: 4 } }}>
          <Box component="form" onSubmit={handleSubmit}>
            <Stack spacing={2.2}>
              <Box>
                <Typography
                  sx={{
                    fontSize: { xs: "1.65rem", sm: "1.95rem" },
                    fontWeight: 900,
                    color: "#163020",
                    lineHeight: 1.1,
                  }}
                >
                  Recuperar contraseña
                </Typography>
                <Typography sx={{ mt: 1, color: "#5f6f65", fontSize: "15px" }}>
                  Escribe el correo de tu cuenta y generaremos un enlace para cambiar tu contraseña.
                </Typography>
              </Box>

              {error ? <Alert severity="error">{error}</Alert> : null}
              {success ? <Alert severity="success">{success}</Alert> : null}

              {resetUrl ? (
                <Alert severity="info">
                  Modo desarrollo: todavía no hay envío de correo SMTP. Abre este enlace para continuar:
                  <Box sx={{ mt: 1.2, wordBreak: "break-all" }}>
                    <Link component={RouterLink} to={`/reset-password?token=${encodeURIComponent(resetToken)}`} sx={{ color: "#166c3b", fontWeight: 800 }}>
                      Ir a cambiar contraseña
                    </Link>
                  </Box>
                </Alert>
              ) : null}

              <Typography sx={{ fontSize: "15px", fontWeight: 700, color: "#2d4735" }}>
                Correo electrónico
              </Typography>
              <TextField
                fullWidth
                required
                name="email"
                type="email"
                placeholder="tu-correo@ejemplo.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                sx={inputSx}
              />

              <Button
                type="submit"
                fullWidth
                variant="contained"
                disabled={loading}
                sx={{
                  height: { xs: 52, sm: 58 },
                  borderRadius: "14px",
                  bgcolor: "#1e8a4e",
                  textTransform: "none",
                  fontSize: { xs: "1rem", sm: "1.12rem" },
                  fontWeight: 800,
                  boxShadow: "0 12px 22px rgba(14,94,43,0.20)",
                  "&:hover": { bgcolor: "#166c3b" },
                }}
              >
                {loading ? "Generando enlace..." : "Generar enlace"}
              </Button>

              <Typography sx={{ textAlign: "center", color: "#5f6f65" }}>
                <Link component={RouterLink} to="/login" underline="none" sx={{ color: "#166c3b", fontWeight: 800 }}>
                  Volver al inicio de sesión
                </Link>
              </Typography>
            </Stack>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
