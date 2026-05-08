import React, { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Chip,
  FormControl,
  MenuItem,
  Paper,
  Select,
  Snackbar,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import SaveRoundedIcon from "@mui/icons-material/SaveRounded";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import ImageOutlinedIcon from "@mui/icons-material/ImageOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import SellOutlinedIcon from "@mui/icons-material/SellOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import StorefrontOutlinedIcon from "@mui/icons-material/StorefrontOutlined";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../../../services/api";
import { getStoredUser } from "../../../services/authStorage";
import { resolveImageUrl } from "../../../utils/media";

const initialForm = {
  name: "",
  typeMaterial: "",
  breed: "",
  origin: "Nacional",
  location: "",
  price: "",
  availability: "Disponible",
  seller: "",
  image: "",
  description: "",
  pedigree: "",
  notes: "",
  certifications: "",
};

export default function ProductForm({
  mode = "create",
  initialValues = null,
  productId = null,
}) {
  const navigate = useNavigate();
  const user = getStoredUser();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [openSuccess, setOpenSuccess] = useState(false);
  const [selectedImageFile, setSelectedImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(
    "https://placehold.co/1200x900/eaf4ec/239b56?text=Vista+previa"
  );

  useEffect(() => {
    if (mode === "edit" && initialValues) {
      setForm({
        name: initialValues.name || "",
        typeMaterial: initialValues.typeMaterial || "",
        breed: initialValues.breed || "",
        origin: initialValues.origin || "Nacional",
        location: initialValues.location || "",
        price: initialValues.price ?? "",
        availability: initialValues.availability || "Disponible",
        seller: initialValues.seller || user?.name || "",
        image: initialValues.image || "",
        description: initialValues.description || "",
        pedigree: initialValues.pedigree || "",
        notes: initialValues.notes || "",
        certifications: Array.isArray(initialValues.certifications)
          ? initialValues.certifications.join(", ")
          : initialValues.certifications || "",
      });
      return;
    }

    setForm((prev) => ({
      ...prev,
      seller: user?.name || "",
    }));
  }, [mode, initialValues, user?.name]);

  useEffect(() => {
    if (!selectedImageFile) {
      setImagePreview(
        form.image
          ? resolveImageUrl(form.image)
          : "https://placehold.co/1200x900/eaf4ec/239b56?text=Vista+previa"
      );
      return;
    }

    const objectUrl = URL.createObjectURL(selectedImageFile);
    setImagePreview(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [selectedImageFile, form.image]);

  const previewCertifications = useMemo(() => {
    return form.certifications
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }, [form.certifications]);

  const previewProduct = useMemo(() => {
    return {
      name: form.name.trim() || "Nombre del producto",
      typeMaterial: form.typeMaterial || "Material",
      breed: form.breed.trim() || "Raza",
      origin: form.origin || "Origen",
      location: form.location.trim() || "Ubicación",
      price: form.price ? Number(form.price) : 0,
      availability: form.availability || "Disponible",
      seller: form.seller.trim() || user?.name || "Mi cuenta",
      image: imagePreview,
      description:
        form.description.trim() ||
        "Aquí se mostrará la descripción del producto una vez que completes el formulario.",
    };
  }, [form, user?.name, imagePreview]);

  const handleChange = (field) => (event) => {
    setForm((prev) => ({
      ...prev,
      [field]: event.target.value,
    }));

    setErrors((prev) => ({
      ...prev,
      [field]: "",
    }));
    setSubmitError("");
  };

  const handleImageFileChange = (event) => {
    const file = event.target.files?.[0] || null;
    setSelectedImageFile(file);
    setErrors((prev) => ({ ...prev, image: "" }));
    setSubmitError("");
  };

  const validateForm = () => {
    const newErrors = {};

    if (!form.name.trim()) newErrors.name = "El nombre es obligatorio";
    if (!form.typeMaterial) newErrors.typeMaterial = "Selecciona un material";
    if (!form.breed.trim()) newErrors.breed = "La raza es obligatoria";
    if (!form.location.trim()) newErrors.location = "La ubicación es obligatoria";
    if (!form.price || Number(form.price) <= 0) {
      newErrors.price = "Ingresa un precio válido";
    }
    if (!form.description.trim()) {
      newErrors.description = "La descripción es obligatoria";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleReset = () => {
    if (mode === "edit" && initialValues) {
      setForm({
        name: initialValues.name || "",
        typeMaterial: initialValues.typeMaterial || "",
        breed: initialValues.breed || "",
        origin: initialValues.origin || "Nacional",
        location: initialValues.location || "",
        price: initialValues.price ?? "",
        availability: initialValues.availability || "Disponible",
        seller: initialValues.seller || user?.name || "",
        image: initialValues.image || "",
        description: initialValues.description || "",
        pedigree: initialValues.pedigree || "",
        notes: initialValues.notes || "",
        certifications: Array.isArray(initialValues.certifications)
          ? initialValues.certifications.join(", ")
          : initialValues.certifications || "",
      });
    } else {
      setForm({
        ...initialForm,
        seller: user?.name || "",
      });
    }

    setSelectedImageFile(null);
    setErrors({});
    setSubmitError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validateForm()) return;

    const payload = new FormData();
    payload.append("name", form.name.trim());
    payload.append("typeMaterial", form.typeMaterial);
    payload.append("breed", form.breed.trim());
    payload.append("origin", form.origin);
    payload.append("location", form.location.trim());
    payload.append("price", String(Number(form.price)));
    payload.append("availability", form.availability);
    payload.append("seller", form.seller.trim());
    payload.append("description", form.description.trim());
    payload.append("pedigree", form.pedigree.trim());
    payload.append("notes", form.notes.trim());
    payload.append("certifications", form.certifications);

    if (selectedImageFile) {
      payload.append("imageFile", selectedImageFile);
    } else if (form.image) {
      payload.append("image", form.image.trim());
    }

    try {
      setLoading(true);
      setSubmitError("");

      if (mode === "edit") {
        await apiRequest(`/products/${productId}`, {
          method: "PUT",
          body: payload,
        });
      } else {
        await apiRequest("/products", {
          method: "POST",
          body: payload,
        });
      }

      setOpenSuccess(true);
      setTimeout(() => {
        navigate("/mis-productos");
      }, 900);
    } catch (error) {
      setSubmitError(error.message || "No fue posible guardar el producto");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            lg: "minmax(0, 1.3fr) minmax(300px, 0.75fr)",
          },
          gap: { xs: 3, lg: 3.5 },
          alignItems: "start",
        }}
      >
        <Paper
          elevation={0}
          sx={{
            p: { xs: 2.2, md: 3.2 },
            borderRadius: { xs: "24px", md: "30px" },
            backgroundColor: "rgba(255,255,255,0.92)",
            border: "1px solid rgba(30, 49, 38, 0.06)",
            boxShadow: "0 16px 34px rgba(0,0,0,0.045)",
          }}
        >
          <Stack spacing={3}>
            <Stack
              direction={{ xs: "column", sm: "row" }}
              justifyContent="space-between"
              alignItems={{ xs: "flex-start", sm: "center" }}
              spacing={1.5}
            >
              <Box>
                <Chip
                  label={mode === "edit" ? "Edición de producto" : "Panel de publicación"}
                  sx={{
                    mb: 1.4,
                    borderRadius: "999px",
                    backgroundColor: "#e5f3e8",
                    color: "#239b56",
                    fontWeight: 800,
                  }}
                />

                <Typography
                  sx={{
                    fontSize: { xs: "1.6rem", sm: "1.9rem", md: "2.35rem" },
                    fontWeight: 900,
                    letterSpacing: "-0.04em",
                    color: "#111111",
                    lineHeight: 1.03,
                  }}
                >
                  {mode === "edit" ? "Edita tu producto" : "Publica un nuevo producto"}
                </Typography>

                <Typography
                  sx={{
                    color: "#66706a",
                    mt: 1,
                    lineHeight: 1.7,
                    maxWidth: 680,
                  }}
                >
                  {mode === "edit"
                    ? "Actualiza la información de tu producto sin perder la línea visual de MyFarm."
                    : "Registra material genético bovino con una estructura clara, profesional y lista para mostrarse en el catálogo de MyFarm."}
                </Typography>
              </Box>

              <Button
                startIcon={<ArrowBackRoundedIcon />}
                onClick={() => navigate(-1)}
                sx={{
                  textTransform: "none",
                  fontWeight: 800,
                  color: "#239b56",
                  borderRadius: "14px",
                }}
              >
                Volver
              </Button>
            </Stack>

            {submitError ? <Alert severity="error">{submitError}</Alert> : null}

            <Box component="form" onSubmit={handleSubmit} sx={{ display: "flex", flexDirection: "column", gap: 2.6 }}>
              <SectionCard
                icon={<SellOutlinedIcon sx={{ color: "#239b56" }} />}
                title="Datos principales"
                description="Completa la información esencial del producto para que aparezca correctamente en el catálogo."
              >
                <TwoColumn>
                  <FieldBlock label="Nombre del producto" error={errors.name}>
                    <TextField value={form.name} onChange={handleChange("name")} placeholder="Ej. Semen Brahman Premium" sx={fieldSx} fullWidth />
                  </FieldBlock>

                  <FieldBlock label="Tipo de material" error={errors.typeMaterial}>
                    <FormControl fullWidth sx={fieldSx}>
                      <Select value={form.typeMaterial} displayEmpty onChange={handleChange("typeMaterial")}>
                        <MenuItem value=""><em>Selecciona una opción</em></MenuItem>
                        <MenuItem value="Semen">Semen</MenuItem>
                        <MenuItem value="Embriones">Embriones</MenuItem>
                        <MenuItem value="Ovocitos">Ovocitos</MenuItem>
                      </Select>
                    </FormControl>
                  </FieldBlock>

                  <FieldBlock label="Raza" error={errors.breed}>
                    <TextField value={form.breed} onChange={handleChange("breed")} placeholder="Ej. Brahman" sx={fieldSx} fullWidth />
                  </FieldBlock>

                  <FieldBlock label="Origen">
                    <FormControl fullWidth sx={fieldSx}>
                      <Select value={form.origin} onChange={handleChange("origin")}>
                        <MenuItem value="Nacional">Nacional</MenuItem>
                        <MenuItem value="Internacional">Internacional</MenuItem>
                      </Select>
                    </FormControl>
                  </FieldBlock>

                  <FieldBlock label="Ubicación" error={errors.location}>
                    <TextField value={form.location} onChange={handleChange("location")} placeholder="Ej. Tuxtla Gutiérrez" sx={fieldSx} fullWidth />
                  </FieldBlock>

                  <FieldBlock label="Precio (MXN)" error={errors.price}>
                    <TextField type="number" value={form.price} onChange={handleChange("price")} placeholder="Ej. 1500" sx={fieldSx} fullWidth />
                  </FieldBlock>

                  <FieldBlock label="Disponibilidad">
                    <FormControl fullWidth sx={fieldSx}>
                      <Select value={form.availability} onChange={handleChange("availability")}>
                        <MenuItem value="Disponible">Disponible</MenuItem>
                        <MenuItem value="Bajo pedido">Bajo pedido</MenuItem>
                        <MenuItem value="Reservado">Reservado</MenuItem>
                      </Select>
                    </FormControl>
                  </FieldBlock>

                  <FieldBlock label="Vendedor">
                    <TextField value={form.seller} onChange={handleChange("seller")} sx={fieldSx} fullWidth disabled />
                  </FieldBlock>
                </TwoColumn>
              </SectionCard>

              <SectionCard
                icon={<ImageOutlinedIcon sx={{ color: "#239b56" }} />}
                title="Imagen y descripción"
                description="Sube una foto del producto desde tu equipo."
              >
                <Stack spacing={2.2}>
                  <FieldBlock label="Imagen del producto" error={errors.image}>
                    <Stack spacing={1.2}>
                      <Button
                        component="label"
                        variant="outlined"
                        startIcon={<ImageOutlinedIcon />}
                        sx={{
                          height: { xs: 50, sm: 52 },
                          borderRadius: "16px",
                          textTransform: "none",
                          fontWeight: 800,
                          color: "#239b56",
                          borderColor: "rgba(35,155,86,0.35)",
                          justifyContent: "flex-start",
                          px: 2,
                        }}
                      >
                        {selectedImageFile ? "Cambiar imagen" : "Seleccionar imagen"}
                        <input
                          hidden
                          type="file"
                          accept="image/png,image/jpeg,image/webp"
                          onChange={handleImageFileChange}
                        />
                      </Button>

                      <Typography sx={{ color: "#66706a", fontSize: "0.88rem" }}>
                        {selectedImageFile
                          ? selectedImageFile.name
                          : form.image
                          ? "Se conservará la imagen actual si no seleccionas una nueva."
                          : "Formatos permitidos: JPG, PNG o WEBP. Máximo 5 MB."}
                      </Typography>
                    </Stack>
                  </FieldBlock>

                  <FieldBlock label="Descripción" error={errors.description}>
                    <TextField value={form.description} onChange={handleChange("description")} placeholder="Describe el producto" sx={fieldSx} fullWidth multiline minRows={5} />
                  </FieldBlock>
                </Stack>
              </SectionCard>

              <SectionCard
                icon={<DescriptionOutlinedIcon sx={{ color: "#239b56" }} />}
                title="Información técnica"
                description="Puedes complementar la ficha con pedigrí, observaciones y certificaciones."
              >
                <Stack spacing={2.2}>
                  <FieldBlock label="Pedigrí / referencia técnica">
                    <TextField value={form.pedigree} onChange={handleChange("pedigree")} placeholder="Información técnica relevante" sx={fieldSx} fullWidth multiline minRows={4} />
                  </FieldBlock>

                  <FieldBlock label="Observaciones">
                    <TextField value={form.notes} onChange={handleChange("notes")} placeholder="Notas adicionales" sx={fieldSx} fullWidth multiline minRows={4} />
                  </FieldBlock>

                  <FieldBlock label="Certificaciones">
                    <TextField value={form.certifications} onChange={handleChange("certifications")} placeholder="Ej. Certificación sanitaria, Pedigrí" sx={fieldSx} fullWidth />
                  </FieldBlock>
                </Stack>
              </SectionCard>

              <Stack direction={{ xs: "column", sm: "row" }} spacing={1.4} justifyContent="flex-end">
                <Button
                  type="button"
                  onClick={handleReset}
                  sx={{
                    height: { xs: 50, sm: 52 },
                    px: 3,
                    borderRadius: "16px",
                    textTransform: "none",
                    fontWeight: 800,
                    color: "#55615a",
                    backgroundColor: "#f1f5f2",
                  }}
                >
                  Restablecer
                </Button>

                <Button
                  type="submit"
                  variant="contained"
                  startIcon={<SaveRoundedIcon />}
                  disabled={loading}
                  sx={{
                    height: { xs: 50, sm: 52 },
                    px: 3.2,
                    borderRadius: "16px",
                    textTransform: "none",
                    fontWeight: 800,
                    backgroundColor: "#239b56",
                    "&:hover": {
                      backgroundColor: "#1f874a",
                    },
                  }}
                >
                  {loading
                    ? mode === "edit"
                      ? "Actualizando..."
                      : "Publicando..."
                    : mode === "edit"
                    ? "Guardar cambios"
                    : "Publicar producto"}
                </Button>
              </Stack>
            </Box>
          </Stack>
        </Paper>

        <Stack spacing={3}>
          <Paper
            elevation={0}
            sx={{
              p: 2.4,
              borderRadius: "30px",
              backgroundColor: "rgba(255,255,255,0.92)",
              border: "1px solid rgba(30, 49, 38, 0.06)",
              boxShadow: "0 16px 34px rgba(0,0,0,0.045)",
            }}
          >
            <Stack spacing={2}>
              <Stack direction="row" spacing={1.2} alignItems="center">
                <ImageOutlinedIcon sx={{ color: "#239b56" }} />
                <Typography sx={{ fontWeight: 900, color: "#151715", fontSize: "1.15rem" }}>
                  Vista previa
                </Typography>
              </Stack>

              <Box
                sx={{
                  width: "100%",
                  height: { xs: 220, sm: 260 },
                  borderRadius: "24px",
                  overflow: "hidden",
                  backgroundColor: "#edf5ef",
                }}
              >
                <Box
                  component="img"
                  src={previewProduct.image}
                  alt="Vista previa del producto"
                  sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
              </Box>

              <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
                <Chip label={previewProduct.typeMaterial} sx={previewChipGreenSx} />
                <Chip label={previewProduct.origin} sx={previewChipGraySx} />
                <Chip label={previewProduct.availability} sx={previewChipLightSx} />
              </Stack>

              <Box>
                <Typography sx={{ fontSize: { xs: "1.45rem", sm: "1.9rem" }, lineHeight: 1.05, fontWeight: 900, letterSpacing: "-0.03em", color: "#111111", mb: 0.5 }}>
                  {previewProduct.name}
                </Typography>

                <Typography sx={{ color: "#239b56", fontWeight: 800, fontSize: "1rem" }}>
                  {previewProduct.breed}
                </Typography>
              </Box>

              <Paper elevation={0} sx={{ p: 2, borderRadius: "20px", backgroundColor: "rgba(255,255,255,0.78)" }}>
                <Typography sx={{ color: "#758079", fontSize: "0.82rem", mb: 0.3 }}>
                  Precio base
                </Typography>

                <Typography sx={{ fontSize: { xs: "1.4rem", sm: "1.7rem" }, fontWeight: 900, color: "#239b56", lineHeight: 1.05 }}>
                  {previewProduct.price
                    ? `$${previewProduct.price.toLocaleString("es-MX")} MXN`
                    : "$0 MXN"}
                </Typography>
              </Paper>

              <Typography sx={{ color: "#5d645f", lineHeight: 1.75, fontSize: "0.95rem" }}>
                {previewProduct.description}
              </Typography>
            </Stack>
          </Paper>

          <Paper
            elevation={0}
            sx={{
              p: 2.4,
              borderRadius: "30px",
              backgroundColor: "rgba(255,255,255,0.92)",
              border: "1px solid rgba(30, 49, 38, 0.06)",
              boxShadow: "0 16px 34px rgba(0,0,0,0.045)",
            }}
          >
            <Stack spacing={1.6}>
              <Stack direction="row" spacing={1.2} alignItems="center">
                <StorefrontOutlinedIcon sx={{ color: "#239b56" }} />
                <Typography sx={{ fontWeight: 900, color: "#151715", fontSize: "1.12rem" }}>
                  Resumen comercial
                </Typography>
              </Stack>

              <SummaryRow label="Ubicación" value={previewProduct.location} />
              <SummaryRow label="Vendedor" value={previewProduct.seller} />
              <SummaryRow
                label="Certificaciones"
                value={previewCertifications.length ? `${previewCertifications.length} registradas` : "Sin registrar"}
              />

              <Box sx={{ pt: 0.5 }}>
                <Typography sx={{ color: "#758079", fontSize: "0.86rem", mb: 1, fontWeight: 700 }}>
                  Certificaciones visibles
                </Typography>

                <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
                  {previewCertifications.length ? (
                    previewCertifications.map((item) => (
                      <Chip
                        key={item}
                        icon={<VerifiedOutlinedIcon />}
                        label={item}
                        sx={{ borderRadius: "999px", backgroundColor: "#eef7f0", color: "#239b56", fontWeight: 700 }}
                      />
                    ))
                  ) : (
                    <Chip
                      label="Sin certificaciones aún"
                      sx={{ borderRadius: "999px", backgroundColor: "#f3f4f6", color: "#68736b", fontWeight: 700 }}
                    />
                  )}
                </Stack>
              </Box>
            </Stack>
          </Paper>
        </Stack>
      </Box>

      <Snackbar
        open={openSuccess}
        autoHideDuration={1200}
        onClose={() => setOpenSuccess(false)}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert severity="success" variant="filled" sx={{ borderRadius: "14px" }}>
          {mode === "edit" ? "Producto actualizado correctamente" : "Producto publicado correctamente"}
        </Alert>
      </Snackbar>
    </>
  );
}

function TwoColumn({ children }) {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: "repeat(2, minmax(0, 1fr))" },
        gap: 2.2,
      }}
    >
      {children}
    </Box>
  );
}

function FieldBlock({ label, error, children }) {
  return (
    <Box>
      <FieldLabel>{label}</FieldLabel>
      {children}
      {error ? <Typography sx={helperTextSx}>{error}</Typography> : null}
    </Box>
  );
}

function SectionCard({ icon, title, description, children }) {
  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 2, md: 2.4 },
        borderRadius: "26px",
        backgroundColor: "#fbfcfb",
        border: "1px solid rgba(30, 49, 38, 0.05)",
      }}
    >
      <Stack spacing={2.1}>
        <Stack direction="row" spacing={1.2} alignItems="center">
          {icon}
          <Box>
            <Typography sx={{ fontWeight: 900, color: "#151715", fontSize: "1.08rem", lineHeight: 1.1 }}>
              {title}
            </Typography>
            <Typography sx={{ color: "#6a726c", fontSize: "0.92rem", mt: 0.4, lineHeight: 1.6 }}>
              {description}
            </Typography>
          </Box>
        </Stack>

        {children}
      </Stack>
    </Paper>
  );
}

function SummaryRow({ label, value }) {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        gap: 2,
        p: 1.4,
        borderRadius: "16px",
        backgroundColor: "#f7faf8",
        flexWrap: "wrap",
      }}
    >
      <Typography sx={{ color: "#758079", fontWeight: 700, fontSize: "0.92rem" }}>
        {label}
      </Typography>

      <Typography sx={{ color: "#1c201d", fontWeight: 800, fontSize: "0.92rem", textAlign: "right" }}>
        {value}
      </Typography>
    </Box>
  );
}

function FieldLabel({ children }) {
  return (
    <Typography
      sx={{
        mb: 0.9,
        ml: 0.2,
        color: "#66706a",
        fontWeight: 700,
        fontSize: "0.95rem",
        lineHeight: 1.2,
      }}
    >
      {children}
    </Typography>
  );
}

const fieldSx = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "18px",
    backgroundColor: "#eef5ef",
    minHeight: 72,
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
  "& .MuiInputBase-input": {
    padding: "22px 20px",
    fontSize: "0.98rem",
  },
  "& .MuiSelect-select": {
    padding: "22px 20px !important",
    minHeight: "unset !important",
    display: "flex",
    alignItems: "center",
    fontSize: "0.98rem",
  },
};

const helperTextSx = {
  color: "#d32f2f",
  fontSize: "0.75rem",
  mt: 0.7,
  ml: 1.6,
};

const previewChipGreenSx = {
  borderRadius: "999px",
  backgroundColor: "#e5f3e8",
  color: "#239b56",
  fontWeight: 800,
};

const previewChipGraySx = {
  borderRadius: "999px",
  backgroundColor: "#f3f4f6",
  color: "#4f5a53",
  fontWeight: 700,
};

const previewChipLightSx = {
  borderRadius: "999px",
  backgroundColor: "#fff4df",
  color: "#b7791f",
  fontWeight: 800,
};
