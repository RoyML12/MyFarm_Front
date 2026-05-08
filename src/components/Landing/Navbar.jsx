import React, { useEffect, useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Button,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Box,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { useNavigate } from "react-router-dom";
import logo from "../../assets/Logo.webp";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  const menuItems = [
    { label: "Inicio", id: "inicio" },
    { label: "Productos", id: "productos" },
    { label: "Pasos", id: "pasos" },
    { label: "Beneficios", id: "beneficios" },
    { label: "Nosotros", id: "nosotros" },
    { label: "Catálogo", id: "catalogo" },
    { label: "Contacto", id: "contacto" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollTo = (sectionId) => {
    const element = document.getElementById(sectionId);

    if (element) {
      const navbarOffset = 100;
      const y =
        element.getBoundingClientRect().top +
        window.pageYOffset -
        navbarOffset;

      window.scrollTo({
        top: y,
        behavior: "smooth",
      });
    }
  };

  const handleGoToStore = () => {
    navigate("/store");
    setOpen(false);
  };

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          backgroundColor: scrolled ? "#1e8a4e" : "transparent",
          color: scrolled ? "#fff" : "#000",
          transition: "all 0.3s ease",
          backdropFilter: "blur(8px)",
          boxShadow: scrolled ? "0 8px 20px rgba(0,0,0,0.15)" : "none",
          mx: scrolled ? { xs: 1, sm: 2 } : 0,
          mt: scrolled ? { xs: 1, sm: 2 } : 0,
          width: scrolled ? { xs: "calc(100% - 16px)", sm: "calc(100% - 32px)" } : "100%",
          borderRadius: scrolled ? "12px" : "0px",
          zIndex: 1200,
        }}
      >
        <Toolbar
          sx={{
            minHeight: { xs: "68px", sm: "76px", md: "80px" },
            display: "flex",
            alignItems: "center",
          }}
        >
          <IconButton
            edge="start"
            sx={{ display: { md: "none" }, color: "inherit", mr: 1 }}
            onClick={() => setOpen(true)}
          >
            <MenuIcon />
          </IconButton>

          <Box
            onClick={() => handleScrollTo("inicio")}
            sx={{
              flexGrow: 1,
              display: "flex",
              alignItems: "center",
              gap: 1,
              cursor: "pointer",
            }}
          >
            <Box
              component="img"
              src={logo}
              alt="logo"
              sx={{
                height: { xs: "46px", sm: "54px", md: "60px" },
                objectFit: "contain",
                filter: scrolled ? "brightness(0) invert(1)" : "none",
                transition: "all 0.3s ease",
              }}
            />

            <Typography
              sx={{
                fontWeight: "bold",
                display: { xs: "none", sm: "block" },
                fontSize: { sm: "1.7rem", md: "2rem" },
                lineHeight: 1,
              }}
            >
              MyFarm
            </Typography>
          </Box>

          <Box
            sx={{
              display: { xs: "none", md: "flex" },
              gap: 1.5,
              alignItems: "center",
            }}
          >
            {menuItems.map((item, i) => (
              <Button
                key={i}
                type="button"
                onClick={() => handleScrollTo(item.id)}
                sx={{
                  color: "inherit",
                  fontWeight: 500,
                  textTransform: "none",
                }}
              >
                {item.label}
              </Button>
            ))}

            <Button
              type="button"
              variant="contained"
              onClick={handleGoToStore}
              sx={{
                backgroundColor: scrolled ? "#fff" : "#1e8a4e",
                color: scrolled ? "#1e8a4e" : "#fff",
                fontWeight: "bold",
                borderRadius: "10px",
                textTransform: "none",
                px: 2.5,
                "&:hover": {
                  backgroundColor: scrolled ? "#eaeaea" : "#166b3c",
                },
              }}
            >
              Tienda
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      <Drawer anchor="left" open={open} onClose={() => setOpen(false)}>
        <Box sx={{ width: { xs: "82vw", sm: 280 }, maxWidth: 320, pt: 2 }}>
          <List>
            {menuItems.map((item, i) => (
              <ListItem key={i} disablePadding>
                <ListItemButton
                  onClick={() => {
                    handleScrollTo(item.id);
                    setOpen(false);
                  }}
                >
                  <ListItemText primary={item.label} />
                </ListItemButton>
              </ListItem>
            ))}

            <ListItem disablePadding sx={{ px: 2, mt: 1 }}>
              <Button
                type="button"
                fullWidth
                variant="contained"
                onClick={handleGoToStore}
                sx={{
                  backgroundColor: "#1e8a4e",
                  color: "#fff",
                  fontWeight: "bold",
                  borderRadius: "10px",
                  textTransform: "none",
                  "&:hover": {
                    backgroundColor: "#166b3c",
                  },
                }}
              >
                Tienda
              </Button>
            </ListItem>
          </List>
        </Box>
      </Drawer>
    </>
  );
};

export default Navbar;