import React from "react";
import { Box, Chip, Divider, Paper, Stack, Typography } from "@mui/material";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";

export default function ProductSpecs({ product }) {
  const certifications = product.certifications?.length
    ? product.certifications
    : ["Sin certificaciones registradas"];

  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 2.2, md: 3 },
        borderRadius: "30px",
        backgroundColor: "rgba(255,255,255,0.90)",
        border: "1px solid rgba(30, 49, 38, 0.06)",
        boxShadow: "0 16px 34px rgba(0,0,0,0.045)",
      }}
    >
      <Typography
        sx={{
          fontSize: { xs: "1.32rem", sm: "1.55rem" },
          fontWeight: 900,
          color: "#151715",
          mb: 2,
        }}
      >
        Información del producto
      </Typography>

      <Stack spacing={2}>
        <SpecRow label="Tipo de material" value={product.typeMaterial} />
        <SpecRow label="Raza" value={product.breed} />
        <SpecRow label="Origen" value={product.origin} />
        <SpecRow label="Ubicación" value={product.location} />
        <SpecRow label="Disponibilidad" value={product.availability} />
      </Stack>

      <Divider sx={{ my: 3 }} />

      <Typography
        sx={{
          fontSize: "1.1rem",
          fontWeight: 800,
          color: "#151715",
          mb: 1,
        }}
      >
        Pedigrí / referencia técnica
      </Typography>

      <Typography sx={{ color: "#626a65", lineHeight: 1.8, mb: 2.5 }}>
        {product.pedigree || "Pendiente de completar información técnica."}
      </Typography>

      <Typography
        sx={{
          fontSize: "1.1rem",
          fontWeight: 800,
          color: "#151715",
          mb: 1,
        }}
      >
        Observaciones
      </Typography>

      <Typography sx={{ color: "#626a65", lineHeight: 1.8, mb: 3 }}>
        {product.notes || "Sin observaciones adicionales."}
      </Typography>

      <Divider sx={{ mb: 3 }} />

      <Typography
        sx={{
          fontSize: "1.1rem",
          fontWeight: 800,
          color: "#151715",
          mb: 1.5,
        }}
      >
        Certificaciones
      </Typography>

      <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
        {certifications.map((item) => (
          <Chip
            key={item}
            icon={<VerifiedOutlinedIcon />}
            label={item}
            sx={{
              height: 36,
              borderRadius: "999px",
              backgroundColor: "#eef7f0",
              color: "#239b56",
              fontWeight: 700,
            }}
          />
        ))}
      </Stack>
    </Paper>
  );
}

function SpecRow({ label, value }) {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: { xs: "column", sm: "row" },
        justifyContent: "space-between",
        gap: 2,
        flexWrap: "wrap",
        p: 1.6,
        borderRadius: "18px",
        backgroundColor: "#f7faf8",
      }}
    >
      <Typography sx={{ color: "#758079", fontWeight: 600 }}>
        {label}
      </Typography>

      <Typography
        sx={{ color: "#1c201d", fontWeight: 800, textAlign: { xs: "left", sm: "right" }, overflowWrap: "anywhere" }}
      >
        {value}
      </Typography>
    </Box>
  );
}
