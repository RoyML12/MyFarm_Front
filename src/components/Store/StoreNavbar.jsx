import React, { useState } from "react";
import {
  AppBar,
  Avatar,
  Box,
  Button,
  Container,
  Divider,
  Drawer,
  IconButton,
  Menu,
  MenuItem,
  Paper,
  Stack,
  Toolbar,
  Typography,
} from "@mui/material";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import LoginRoundedIcon from "@mui/icons-material/LoginRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import { useLocation, useNavigate } from "react-router-dom";
import { apiRequest } from "../../services/api";
import { clearAuthSession, getStoredUser, isAuthenticated } from "../../services/authStorage";
import Logo from "../../assets/Logo.webp";

const navItems = [
  { label: "Tienda", path: "/store", public: true },
  { label: "Favoritos", path: "/favoritos", public: false },
  { label: "Mensajes", path: "/mensajes", public: false },
  { label: "Mis productos", path: "/mis-productos", public: false },
  { label: "Publicar", path: "/productos/nuevo", public: false },
];

export default function StoreNavbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuAnchor, setUserMenuAnchor] = useState(null);

  const user = getStoredUser();
  const loggedIn = isAuthenticated() && Boolean(user);
  const displayName = loggedIn ? user?.name || user?.fullName || "Usuario" : "Invitado";
  const displayEmail = loggedIn ? user?.email || "" : "Accede para gestionar tu cuenta";
  const avatarText = getAvatarText(displayName);

  const handleOpenUserMenu = (event) => {
    setUserMenuAnchor(event.currentTarget);
  };

  const handleCloseUserMenu = () => {
    setUserMenuAnchor(null);
  };

  const handleLogout = async () => {
    try {
      if (loggedIn) {
        await apiRequest("/auth/logout", { method: "POST" });
      }
    } catch {
      // cierre local aunque el backend falle
    } finally {
      clearAuthSession();
      setMobileOpen(false);
      handleCloseUserMenu();
      navigate("/store");
    }
  };

  const goTo = (path, isPublic = false) => {
    setMobileOpen(false);
    handleCloseUserMenu();

    if (!loggedIn && !isPublic) {
      navigate("/login", { state: { from: path } });
      return;
    }

    navigate(path);
  };

  return (
    <>
      <AppBar
        position="static"
        elevation={0}
        sx={{
          background: "rgba(244,245,242,0.88)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(30, 49, 38, 0.06)",
          color: "#111111",
        }}
      >
        <Container maxWidth="xl" sx={{ px: { xs: 1.5, sm: 2, md: 3 } }}>
          <Toolbar disableGutters sx={{ minHeight: { xs: 68, sm: 76, md: 88 } }}>
            <Stack
              direction="row"
              alignItems="center"
              spacing={{ xs: 0.8, sm: 1.2, md: 1.6 }}
              sx={{ cursor: "pointer", mr: { xs: 1, md: 3 }, minWidth: 0 }}
              onClick={() => navigate("/store")}
            >
              <Box sx={{ width: { xs: 44, sm: 58, md: 78 }, height: { xs: 44, sm: 58, md: 78 }, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Box component="img" src={Logo} alt="Logo MyFarm" sx={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }} />
              </Box>

              <Typography sx={{ fontSize: { xs: "1.45rem", sm: "1.9rem", md: "2.15rem" }, fontWeight: 900, letterSpacing: "-0.04em", color: "#111111", lineHeight: 1, whiteSpace: "nowrap" }}>
                MyFarm
              </Typography>
            </Stack>

            <Stack direction="row" spacing={0.8} sx={{ display: { xs: "none", md: "flex" }, flex: 1, minWidth: 0 }}>
              {navItems.map((item) => {
                const active = location.pathname === item.path;
                return (
                  <Button
                    key={item.path}
                    onClick={() => goTo(item.path, item.public)}
                    sx={{
                      height: 44,
                      px: { md: 1.2, lg: 1.8 },
                      borderRadius: "14px",
                      textTransform: "none",
                      fontWeight: 800,
                      fontSize: { md: "0.88rem", lg: "0.95rem" },
                      color: active ? "#239b56" : "#3f4842",
                      backgroundColor: active ? "#e5f3e8" : "transparent",
                      whiteSpace: "nowrap",
                      "&:hover": {
                        backgroundColor: active ? "#e5f3e8" : "#eef4ef",
                      },
                    }}
                  >
                    {item.label}
                  </Button>
                );
              })}
            </Stack>

            <Stack direction="row" spacing={{ xs: 0.8, sm: 1.2 }} alignItems="center" sx={{ ml: "auto", minWidth: 0 }}>
              <Paper
                elevation={0}
                onClick={handleOpenUserMenu}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.2,
                  px: { xs: 0.7, sm: 1.1 },
                  py: { xs: 0.6, sm: 0.9 },
                  borderRadius: { xs: "16px", sm: "18px" },
                  backgroundColor: "rgba(255,255,255,0.86)",
                  border: "1px solid rgba(30, 49, 38, 0.06)",
                  cursor: "pointer",
                  minWidth: 0,
                }}
              >
                <Avatar sx={{ width: { xs: 36, sm: 40 }, height: { xs: 36, sm: 40 }, bgcolor: loggedIn ? "#e5f3e8" : "#f3f4f6", color: loggedIn ? "#239b56" : "#6b7280", fontWeight: 900 }}>
                  {loggedIn ? avatarText : <PersonRoundedIcon fontSize="small" />}
                </Avatar>

                <Box sx={{ display: { xs: "none", sm: "block" }, minWidth: 0 }}>
                  <Typography sx={{ fontSize: "0.95rem", fontWeight: 800, lineHeight: 1.1, color: "#111111", maxWidth: 150, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {displayName}
                  </Typography>
                </Box>
              </Paper>

              <IconButton
                onClick={() => setMobileOpen(true)}
                sx={{ display: { xs: "inline-flex", md: "none" }, width: { xs: 40, sm: 44 }, height: { xs: 40, sm: 44 }, borderRadius: "14px", backgroundColor: "#ffffff", border: "1px solid rgba(30, 49, 38, 0.06)", color: "#239b56" }}
              >
                <MenuRoundedIcon />
              </IconButton>
            </Stack>
          </Toolbar>
        </Container>
      </AppBar>

      <Menu
        anchorEl={userMenuAnchor}
        open={Boolean(userMenuAnchor)}
        onClose={handleCloseUserMenu}
        PaperProps={{ sx: { mt: 1.2, minWidth: { xs: 220, sm: 240 }, maxWidth: "calc(100vw - 32px)", borderRadius: "20px", p: 0.8, boxShadow: "0 18px 38px rgba(0,0,0,0.10)" } }}
      >
        <Box sx={{ px: 1.4, py: 1 }}>
          <Typography sx={{ fontWeight: 900, color: "#111111", overflowWrap: "anywhere" }}>{displayName}</Typography>
          <Typography sx={{ color: "#6a726c", fontSize: "0.9rem", mt: 0.3, overflowWrap: "anywhere" }}>{displayEmail}</Typography>
        </Box>

        <Divider sx={{ my: 0.6 }} />

        {!loggedIn ? (
          <MenuItem onClick={() => goTo("/login", true)} sx={menuItemSx}>
            <LoginRoundedIcon fontSize="small" />
            <span>Iniciar sesión</span>
          </MenuItem>
        ) : (
          <MenuItem onClick={handleLogout} sx={menuItemSx}>
            <LogoutRoundedIcon fontSize="small" />
            <span>Cerrar sesión</span>
          </MenuItem>
        )}
      </Menu>

      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        PaperProps={{ sx: { width: { xs: "86vw", sm: 330 }, maxWidth: 360, p: { xs: 1.5, sm: 2 }, backgroundColor: "#f4f5f2" } }}
      >
        <Stack spacing={2} sx={{ minWidth: 0 }}>
          <Paper elevation={0} sx={{ p: 1.4, borderRadius: "20px", backgroundColor: "#ffffff", border: "1px solid rgba(30, 49, 38, 0.06)", minWidth: 0 }}>
            <Stack direction="row" spacing={1.4} alignItems="center" sx={{ minWidth: 0 }}>
              <Avatar sx={{ width: 46, height: 46, bgcolor: loggedIn ? "#e5f3e8" : "#f3f4f6", color: loggedIn ? "#239b56" : "#6b7280", fontWeight: 900, flexShrink: 0 }}>
                {loggedIn ? avatarText : <PersonRoundedIcon fontSize="small" />}
              </Avatar>
              <Box sx={{ minWidth: 0 }}>
                <Typography sx={{ fontWeight: 900, color: "#111111", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{displayName}</Typography>
                <Typography sx={{ color: "#6a726c", fontSize: "0.88rem", overflowWrap: "anywhere" }}>{displayEmail}</Typography>
              </Box>
            </Stack>
          </Paper>

          <Stack spacing={1}>
            {navItems.map((item) => {
              const active = location.pathname === item.path;
              return (
                <Button
                  key={item.path}
                  onClick={() => goTo(item.path, item.public)}
                  sx={{ justifyContent: "flex-start", height: 48, borderRadius: "16px", textTransform: "none", fontWeight: 800, color: active ? "#239b56" : "#3f4842", backgroundColor: active ? "#e5f3e8" : "#ffffff", border: "1px solid rgba(30, 49, 38, 0.06)" }}
                >
                  {item.label}
                </Button>
              );
            })}

            {!loggedIn ? (
              <Button onClick={() => goTo("/login", true)} startIcon={<LoginRoundedIcon />} sx={mobileActionSx}>
                Iniciar sesión
              </Button>
            ) : (
              <Button onClick={handleLogout} startIcon={<LogoutRoundedIcon />} sx={mobileActionSx}>
                Cerrar sesión
              </Button>
            )}
          </Stack>
        </Stack>
      </Drawer>
    </>
  );
}

function getAvatarText(name) {
  if (!name) return "U";
  return name.split(" ").filter(Boolean).slice(0, 2).map((part) => part[0]?.toUpperCase()).join("");
}

const menuItemSx = {
  gap: 1.2,
  borderRadius: "14px",
  fontWeight: 700,
  color: "#37423c",
  minHeight: 44,
};

const mobileActionSx = {
  justifyContent: "flex-start",
  height: 48,
  borderRadius: "16px",
  textTransform: "none",
  fontWeight: 800,
  color: "#3f4842",
  backgroundColor: "#ffffff",
  border: "1px solid rgba(30, 49, 38, 0.06)",
};
