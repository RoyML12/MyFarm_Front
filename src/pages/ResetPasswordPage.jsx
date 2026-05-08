import React, { useMemo, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  IconButton,
  InputAdornment,
  Link,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import { Link as RouterLink, useNavigate, useSearchParams } from "react-router-dom";
import { publicRequest } from "../services/api";

export default function ResetPasswordPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = useMemo(() => searchParams.get("token") || "", [searchParams]);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [form, setForm] = useState({
    password: "",
    confirmPassword: "",
  });

  const handleChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!token) {
      setError("El enlace de recuperación no tiene token.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Las contraseñas no coinciden.");
      return;
    }

    try {
      setLoading(true);
      const data = await publicRequest("/auth/reset-password", {
        method: "POST",
        body: JSON.stringify({
          token,
          password: form.password,
          confirmPassword: form.confirmPassword,
        }),
      });

      setSuccess(data?.message || "Contraseña actualizada correctamente");
      setTimeout(() => navigate("/login", { replace: true }), 1200);
    } catch (err) {
      setError(err.message || "No fue posible cambiar la contraseña");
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
                  Nueva contraseña
                </Typography>
                <Typography sx={{ mt: 1, color: "#5f6f65", fontSize: "15px" }}>
                  Escribe una contraseña nueva para recuperar el acceso a tu cuenta.
                </Typography>
              </Box>

              {!token ? <Alert severity="warning">El enlace no contiene token. Solicita uno nuevo.</Alert> : null}
              {error ? <Alert severity="error">{error}</Alert> : null}
              {success ? <Alert severity="success">{success}</Alert> : null}

              <Typography sx={{ fontSize: "15px", fontWeight: 700, color: "#2d4735" }}>
                Nueva contraseña
              </Typography>
              <TextField
                fullWidth
                required
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Mínimo 6 caracteres"
                value={form.password}
                onChange={handleChange}
                sx={inputSx}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={() => setShowPassword((prev) => !prev)} size="small">
                        {showPassword ? <VisibilityOutlinedIcon sx={{ color: "#96aa94" }} /> : <VisibilityOffOutlinedIcon sx={{ color: "#96aa94" }} />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              <Typography sx={{ fontSize: "15px", fontWeight: 700, color: "#2d4735" }}>
                Confirmar contraseña
              </Typography>
              <TextField
                fullWidth
                required
                name="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Repite tu nueva contraseña"
                value={form.confirmPassword}
                onChange={handleChange}
                sx={inputSx}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={() => setShowConfirmPassword((prev) => !prev)} size="small">
                        {showConfirmPassword ? <VisibilityOutlinedIcon sx={{ color: "#96aa94" }} /> : <VisibilityOffOutlinedIcon sx={{ color: "#96aa94" }} />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              <Button
                type="submit"
                fullWidth
                variant="contained"
                disabled={loading || !token}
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
                {loading ? "Actualizando..." : "Cambiar contraseña"}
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
