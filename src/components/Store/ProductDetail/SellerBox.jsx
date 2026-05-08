import React, { useState } from "react";
import { Avatar, Box, Button, Paper, Stack, Typography } from "@mui/material";
import ForumOutlinedIcon from "@mui/icons-material/ForumOutlined";
import ContactSellerDialog from "../Messages/ContactSellerDialog";

export default function SellerBox({ product }) {
  const [openContact, setOpenContact] = useState(false);

  return (
    <>
      <Paper
        elevation={0}
        sx={{
          p: 2.4,
          borderRadius: "26px",
          backgroundColor: "rgba(255,255,255,0.90)",
          border: "1px solid rgba(30, 49, 38, 0.06)",
          boxShadow: "0 16px 34px rgba(0,0,0,0.045)",
        }}
      >
        <Typography
          sx={{
            fontSize: "1.15rem",
            fontWeight: 900,
            color: "#151715",
            mb: 1.8,
          }}
        >
          Vendedor
        </Typography>

        <Stack direction="row" spacing={1.6} alignItems="center">
          <Avatar
            sx={{
              width: 52,
              height: 52,
              bgcolor: "#e5f3e8",
              color: "#239b56",
              fontWeight: 900,
            }}
          >
            {product?.seller?.charAt(0) || "V"}
          </Avatar>

          <Box>
            <Typography sx={{ fontWeight: 800, color: "#1a1d1a", lineHeight: 1.2 }}>
              {product?.seller || "Vendedor"}
            </Typography>

            <Typography sx={{ color: "#6a726c", fontSize: "0.92rem", mt: 0.2 }}>
              Perfil comercial activo
            </Typography>
          </Box>
        </Stack>

        <Button
          fullWidth
          variant="contained"
          startIcon={<ForumOutlinedIcon />}
          onClick={() => setOpenContact(true)}
          sx={{
            mt: 2.2,
            height: 50,
            borderRadius: "16px",
            textTransform: "none",
            fontWeight: 800,
            fontSize: "0.95rem",
            backgroundColor: "#239b56",
            "&:hover": {
              backgroundColor: "#1f874a",
            },
          }}
        >
          Enviar mensaje
        </Button>
      </Paper>

      <ContactSellerDialog
        open={openContact}
        onClose={() => setOpenContact(false)}
        product={product}
      />
    </>
  );
}
