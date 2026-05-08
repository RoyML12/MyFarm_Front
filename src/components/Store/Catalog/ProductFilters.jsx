import React from "react";
import {
  Box,
  Button,
  FormControl,
  InputAdornment,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import RestartAltRoundedIcon from "@mui/icons-material/RestartAltRounded";

export default function ProductFilters({
  filters,
  materialTypes,
  breeds,
  origins,
  locations,
  onFilterChange,
  onResetFilters,
}) {
  const handleFieldChange = (field) => (event) => {
    onFilterChange(field, event.target.value);
  };

  const fieldSx = {
    width: "100%",
    minWidth: 0,
    "& .MuiOutlinedInput-root": {
      minHeight: { xs: 50, sm: 54 },
      borderRadius: { xs: "16px", md: "18px" },
      backgroundColor: "#eef5ef",
      transition: "all 0.2s ease",
      "& fieldset": {
        borderColor: "transparent",
      },
      "&:hover fieldset": {
        borderColor: "transparent",
      },
      "&.Mui-focused": {
        backgroundColor: "#f5fbf6",
      },
      "&.Mui-focused fieldset": {
        borderColor: "#239b56",
        borderWidth: "1.5px",
      },
    },
    "& .MuiInputLabel-root": {
      color: "#66706a",
      fontWeight: 700,
      fontSize: { xs: "0.88rem", md: "0.95rem" },
    },
    "& .MuiInputBase-input": {
      fontWeight: 600,
      color: "#2f3732",
    },
  };

  return (
    <Box
      sx={{
        p: { xs: 1.4, sm: 2, lg: 2.3 },
        borderRadius: { xs: "22px", sm: "26px", md: "30px" },
        backgroundColor: "rgba(255,255,255,0.90)",
        backdropFilter: "blur(12px)",
        border: "1px solid rgba(30, 49, 38, 0.06)",
        boxShadow: "0 16px 34px rgba(0,0,0,0.045)",
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, minmax(0, 1fr))",
            md: "repeat(3, minmax(0, 1fr))",
            lg: "minmax(260px, 1.35fr) repeat(5, minmax(130px, 0.8fr)) auto",
          },
          gap: { xs: 1.2, sm: 1.4, lg: 1.6 },
          alignItems: "center",
        }}
      >
        <TextField
          label="Buscar"
          placeholder="Nombre, raza o vendedor"
          value={filters.search}
          onChange={handleFieldChange("search")}
          sx={{ ...fieldSx, gridColumn: { xs: "1", sm: "1 / -1", lg: "auto" } }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchRoundedIcon sx={{ color: "#7b867f" }} />
              </InputAdornment>
            ),
          }}
        />

        <FormControl sx={fieldSx}>
          <InputLabel>Material</InputLabel>
          <Select value={filters.typeMaterial} label="Material" onChange={handleFieldChange("typeMaterial")}>
            <MenuItem value="all">Todos</MenuItem>
            {materialTypes.map((type) => (
              <MenuItem key={type} value={type}>
                {type}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl sx={fieldSx}>
          <InputLabel>Raza</InputLabel>
          <Select value={filters.breed} label="Raza" onChange={handleFieldChange("breed")}>
            <MenuItem value="all">Todas</MenuItem>
            {breeds.map((breed) => (
              <MenuItem key={breed} value={breed}>
                {breed}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl sx={fieldSx}>
          <InputLabel>Origen</InputLabel>
          <Select value={filters.origin} label="Origen" onChange={handleFieldChange("origin")}>
            <MenuItem value="all">Todos</MenuItem>
            {origins.map((origin) => (
              <MenuItem key={origin} value={origin}>
                {origin}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl sx={fieldSx}>
          <InputLabel>Ubicación</InputLabel>
          <Select value={filters.location} label="Ubicación" onChange={handleFieldChange("location")}>
            <MenuItem value="all">Todas</MenuItem>
            {locations.map((location) => (
              <MenuItem key={location} value={location}>
                {location}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <TextField
          type="number"
          label="Precio máximo"
          placeholder="Ej. 10000"
          value={filters.priceMax}
          onChange={handleFieldChange("priceMax")}
          sx={fieldSx}
        />

        <Button
          variant="contained"
          startIcon={<RestartAltRoundedIcon />}
          onClick={onResetFilters}
          sx={{
            height: { xs: 50, sm: 54 },
            width: { xs: "100%", lg: "auto" },
            gridColumn: { xs: "1", sm: "1 / -1", lg: "auto" },
            px: { xs: 2.4, lg: 2.8 },
            borderRadius: { xs: "16px", md: "18px" },
            textTransform: "none",
            fontWeight: 900,
            fontSize: "0.98rem",
            whiteSpace: "nowrap",
            backgroundColor: "#239b56",
            boxShadow: "0 12px 28px rgba(35, 155, 86, 0.22)",
            "&:hover": {
              backgroundColor: "#1f874a",
            },
          }}
        >
          Limpiar
        </Button>
      </Box>
    </Box>
  );
}
