import React, { useState } from "react";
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
import { Link as RouterLink, useNavigate } from "react-router-dom";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import CloseOutlinedIcon from "@mui/icons-material/CloseOutlined";
import { publicRequest } from "../../services/api";
import { saveAuthSession } from "../../services/authStorage";

export default function SignInForm() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
    setError("");
  };

  const clearField = (field) => {
    setForm((prev) => ({
      ...prev,
      [field]: "",
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);
      const data = await publicRequest("/auth/register", {
        method: "POST",
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim().toLowerCase(),
          password: form.password,
          confirmPassword: form.confirmPassword,
        }),
      });

      saveAuthSession(data);
      navigate("/store", { replace: true });
    } catch (err) {
      setError(err.message || "No fue posible crear la cuenta");
    } finally {
      setLoading(false);
    }
  };

  const inputSx = {
    "& .MuiOutlinedInput-root": {
      height: { xs: 52, sm: 58 },
      borderRadius: "12px",
      backgroundColor: "#d2e6d6",
      fontSize: { xs: "1rem", sm: "1.1rem" },
      boxShadow: "none",
      "& fieldset": {
        border: "none",
      },
      "&:hover fieldset": {
        border: "none",
      },
      "&.Mui-focused fieldset": {
        border: "none",
      },
    },
    "& .MuiInputBase-input::placeholder": {
      color: "#55615a",
      opacity: 1,
    },
    "& input:-webkit-autofill": {
      WebkitBoxShadow: "0 0 0 1000px #d2e6d6 inset",
      WebkitTextFillColor: "#111",
      caretColor: "#111",
      borderRadius: "12px",
      transition: "background-color 9999s ease-out 0s",
    },
  };

  const clearAdornment = (field) =>
    form[field] ? (
      <InputAdornment position="end">
        <IconButton onClick={() => clearField(field)} size="small">
          <CloseOutlinedIcon sx={{ fontSize: 18, color: "#96aa94" }} />
        </IconButton>
      </InputAdornment>
    ) : null;

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: "430px",
        mx: { xs: "auto", md: 0 },
        ml: { md: "auto" },
        pr: { xs: 0, md: 1, lg: 3 },
        transform: { xs: "none", md: "translateY(-6px)" },
        order: { xs: 3, md: 3 },
      }}
    >
      <Card
        elevation={0}
        sx={{
          borderRadius: "28px",
          background: "rgba(255,255,255,0.88)",
          backdropFilter: "blur(12px)",
          boxShadow: "0 20px 50px rgba(16, 45, 26, 0.12)",
          border: "1px solid rgba(30, 138, 78, 0.10)",
          overflow: "hidden",
        }}
      >
        <CardContent
          sx={{
            p: { xs: 2.4, sm: 4 },
            "&:last-child": {
              pb: { xs: 2.4, sm: 4 },
            },
          }}
        >
          <Box component="form" onSubmit={handleSubmit}>
            <Stack spacing={2}>
              <Box sx={{ mb: 0.5 }}>
                <Typography
                  sx={{
                    fontSize: { xs: "1.55rem", sm: "1.75rem" },
                    fontWeight: 800,
                    color: "#163020",
                    mb: 0.5,
                  }}
                >
                  Bienvenido
                </Typography>
                <Typography
                  sx={{
                    fontSize: "15px",
                    color: "#5f6f65",
                  }}
                >
                  Completa tus datos para registrarte
                </Typography>
              </Box>

              {error ? <Alert severity="error">{error}</Alert> : null}

              <Typography
                sx={{
                  fontSize: "15px",
                  fontWeight: 600,
                  color: "#2d4735",
                }}
              >
                Nombre completo
              </Typography>
              <TextField
                fullWidth
                name="name"
                placeholder="Ingresa tu nombre completo"
                value={form.name}
                onChange={handleChange}
                sx={inputSx}
                InputProps={{
                  endAdornment: clearAdornment("name"),
                }}
              />

              <Typography
                sx={{
                  fontSize: "15px",
                  fontWeight: 600,
                  color: "#2d4735",
                }}
              >
                Correo
              </Typography>
              <TextField
                fullWidth
                name="email"
                type="email"
                placeholder="Ingresa tu correo"
                value={form.email}
                onChange={handleChange}
                sx={inputSx}
                InputProps={{
                  endAdornment: clearAdornment("email"),
                }}
              />

              <Typography
                sx={{
                  fontSize: "15px",
                  fontWeight: 600,
                  color: "#2d4735",
                }}
              >
                Contraseña
              </Typography>
              <TextField
                fullWidth
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Contraseña"
                value={form.password}
                onChange={handleChange}
                sx={inputSx}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword((prev) => !prev)}
                        size="small"
                      >
                        {showPassword ? (
                          <VisibilityOutlinedIcon sx={{ color: "#96aa94" }} />
                        ) : (
                          <VisibilityOffOutlinedIcon
                            sx={{ color: "#96aa94" }}
                          />
                        )}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              <Typography
                sx={{
                  fontSize: "15px",
                  fontWeight: 600,
                  color: "#2d4735",
                }}
              >
                Confirmar contraseña
              </Typography>
              <TextField
                fullWidth
                name="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirma tu contraseña"
                value={form.confirmPassword}
                onChange={handleChange}
                sx={inputSx}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowConfirmPassword((prev) => !prev)}
                        size="small"
                      >
                        {showConfirmPassword ? (
                          <VisibilityOutlinedIcon sx={{ color: "#96aa94" }} />
                        ) : (
                          <VisibilityOffOutlinedIcon
                            sx={{ color: "#96aa94" }}
                          />
                        )}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              <Typography sx={{ textAlign: "right", mt: 0.5 }}>
                <Link
                  component={RouterLink}
                  to="/login"
                  underline="none"
                  sx={{
                    color: "#2d4735",
                    fontSize: "15px",
                    fontWeight: 600,
                    transition: "0.2s ease",
                    "&:hover": {
                      color: "#0f572e",
                    },
                  }}
                >
                  ¿Ya tienes cuenta? Inicia sesión
                </Link>
              </Typography>

              <Button
                type="submit"
                fullWidth
                variant="contained"
                disabled={loading}
                sx={{
                  mt: 1,
                  height: { xs: 52, sm: 58 },
                  borderRadius: "14px",
                  bgcolor: "#1e8a4e",
                  color: "#fff",
                  textTransform: "none",
                  fontSize: { xs: "1rem", sm: "1.25rem" },
                  fontWeight: 700,
                  boxShadow: "0 12px 22px rgba(14,94,43,0.20)",
                  "&:hover": {
                    bgcolor: "#166c3b",
                  },
                }}
              >
                {loading ? "Creando cuenta..." : "Crear cuenta"}
              </Button>
            </Stack>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
