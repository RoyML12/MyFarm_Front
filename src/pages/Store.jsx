import React, { useEffect, useMemo, useState } from "react";
import {
  Box,
  Button,
  Chip,
  Container,
  Grid,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import ProductCard from "../components/Store/Catalog/ProductCard";
import ProductFilters from "../components/Store/Catalog/ProductFilters";
import StoreNavbar from "../components/Store/StoreNavbar";
import { publicRequest } from "../services/api";
import heroCatalog from "../assets/farmer-cow.webp";

const initialFilters = {
  search: "",
  typeMaterial: "all",
  breed: "all",
  origin: "all",
  location: "all",
  priceMax: "",
};

function buildFilterOptions(values) {
  return [
    ...new Set(
      values
        .map((value) => (typeof value === "string" ? value.trim() : value))
        .filter(Boolean)
    ),
  ].sort((a, b) => String(a).localeCompare(String(b), "es"));
}

export default function Store() {
  const [filters, setFilters] = useState(initialFilters);
  const [products, setProducts] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadFilterProducts = async () => {
    try {
      const data = await publicRequest("/products");
      setAllProducts(data.items || []);
    } catch {
      setAllProducts([]);
    }
  };

  const loadProducts = async (activeFilters = filters) => {
    try {
      setLoading(true);
      setError("");

      const params = new URLSearchParams();
      if (activeFilters.search.trim()) params.append("search", activeFilters.search.trim());
      if (activeFilters.typeMaterial !== "all") params.append("typeMaterial", activeFilters.typeMaterial);
      if (activeFilters.breed !== "all") params.append("breed", activeFilters.breed);
      if (activeFilters.origin !== "all") params.append("origin", activeFilters.origin);
      if (activeFilters.location !== "all") params.append("location", activeFilters.location);
      if (activeFilters.priceMax) params.append("priceMax", activeFilters.priceMax);

      const query = params.toString();
      const data = await publicRequest(`/products${query ? `?${query}` : ""}`);
      setProducts(data.items || []);
    } catch (err) {
      setError(err.message || "No fue posible cargar el catálogo");
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFilterProducts();
  }, []);

  useEffect(() => {
    const timeout = setTimeout(() => {
      loadProducts(filters);
    }, 250);

    return () => clearTimeout(timeout);
  }, [filters]);

  const productsForFilters = allProducts.length > 0 ? allProducts : products;

  const breeds = useMemo(
    () => buildFilterOptions(productsForFilters.map((item) => item.breed)),
    [productsForFilters]
  );
  const origins = useMemo(
    () => buildFilterOptions(productsForFilters.map((item) => item.origin)),
    [productsForFilters]
  );
  const locations = useMemo(
    () => buildFilterOptions(productsForFilters.map((item) => item.location)),
    [productsForFilters]
  );
  const materialTypes = useMemo(
    () => buildFilterOptions(productsForFilters.map((item) => item.typeMaterial)),
    [productsForFilters]
  );

  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  const handleResetFilters = () => {
    setFilters(initialFilters);
  };

  return (
    <>
      <StoreNavbar />
      <Box sx={{ minHeight: "100vh", backgroundColor: "#f4f5f2", position: "relative", overflowX: "hidden" }}>
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 12% 18%, rgba(61, 145, 87, 0.12) 0%, rgba(61, 145, 87, 0.05) 18%, transparent 36%), radial-gradient(circle at 88% 12%, rgba(174, 216, 186, 0.55) 0%, rgba(174, 216, 186, 0.18) 22%, transparent 44%)",
            pointerEvents: "none",
          }}
        />

        <Container maxWidth="xl" sx={{ position: "relative", zIndex: 1, px: { xs: 2, sm: 3, md: 4 } }}>
          <Box sx={{ pt: { xs: 3, sm: 4.5, md: 6 }, pb: { xs: 2.4, md: 4.5 } }}>
            <Grid container spacing={{ xs: 3, md: 6 }} alignItems="center">
              <Grid item xs={12} md={6.3}>
                <Stack spacing={{ xs: 1.8, sm: 2.2 }}>
                  <Chip label="Catálogo premium" sx={{ width: "fit-content", height: 36, px: 0.8, borderRadius: "999px", backgroundColor: "#e5f3e8", color: "#239b56", fontWeight: 800, fontSize: "0.88rem" }} />

                  <Typography sx={{ fontSize: { xs: "2rem", sm: "2.75rem", md: "3.65rem", lg: "4.1rem" }, lineHeight: { xs: 1.04, md: 0.98 }, fontWeight: 900, letterSpacing: "-0.04em", color: "#111111", maxWidth: 760 }}>
                    Descubre genética bovina <Box component="span" sx={{ color: "#239b56" }}>de alto valor</Box>
                  </Typography>

                  <Typography sx={{ display: { xs: "none", sm: "block" }, maxWidth: 650, color: "#5d645f", fontSize: { sm: "1rem", md: "1.1rem" }, lineHeight: 1.75 }}>
                    Explora semen, embriones y ovocitos de productores especializados, con información clara para tomar mejores decisiones.
                  </Typography>

                  <Stack direction={{ xs: "column", sm: "row" }} spacing={1.4} sx={{ pt: 0.5 }}>
                    <Button variant="contained" sx={{ height: { xs: 50, sm: 56 }, width: { xs: "100%", sm: "auto" }, px: { xs: 2.6, sm: 4 }, borderRadius: "18px", textTransform: "none", fontWeight: 800, fontSize: "1rem", backgroundColor: "#239b56", boxShadow: "0 14px 34px rgba(35, 155, 86, 0.28)", "&:hover": { backgroundColor: "#1f874a", boxShadow: "0 16px 36px rgba(35, 155, 86, 0.34)" } }}>
                      Explorar catálogo
                    </Button>

                    <Paper elevation={0} sx={{ minHeight: { xs: 50, sm: 56 }, width: { xs: "100%", sm: "auto" }, px: 2.3, display: "flex", alignItems: "center", justifyContent: { xs: "center", sm: "flex-start" }, borderRadius: "18px", backgroundColor: "rgba(255,255,255,0.72)", backdropFilter: "blur(10px)", border: "1px solid rgba(30, 49, 38, 0.06)" }}>
                      <Typography sx={{ fontWeight: 800, color: "#1b1f1c", fontSize: "0.98rem" }}>
                        {loading ? "Cargando catálogo..." : `${products.length} productos encontrados`}
                      </Typography>
                    </Paper>
                  </Stack>
                </Stack>
              </Grid>

              <Grid item xs={12} md={5.7}>
                <Box sx={{ position: "relative", minHeight: { xs: 250, sm: 320, md: 420 }, display: "flex", alignItems: "center", justifyContent: "center", mt: { xs: 0.5, md: 0 } }}>
                  <Box sx={{ position: "absolute", width: { xs: 230, sm: 300, md: 420 }, height: { xs: 230, sm: 300, md: 420 }, borderRadius: "50%", background: "radial-gradient(circle, rgba(182, 223, 193, 0.68) 0%, rgba(182, 223, 193, 0.22) 42%, rgba(244,245,242,0) 72%)", filter: "blur(4px)" }} />

                  <Box component="img" src={heroCatalog} alt="Catálogo MyFarm" sx={{ position: "relative", width: "100%", maxWidth: { xs: 360, sm: 440, md: 520 }, maxHeight: { xs: 320, sm: 390, md: 480 }, objectFit: "contain", filter: "drop-shadow(0 32px 28px rgba(0,0,0,0.12))" }} />
                </Box>
              </Grid>
            </Grid>
          </Box>

          <Box sx={{ pb: { xs: 2, md: 2.5 } }}>
            <ProductFilters
              filters={filters}
              materialTypes={materialTypes}
              breeds={breeds}
              origins={origins}
              locations={locations}
              onFilterChange={handleFilterChange}
              onResetFilters={handleResetFilters}
            />
          </Box>

          <Stack direction={{ xs: "column", md: "row" }} alignItems={{ xs: "flex-start", md: "center" }} justifyContent="space-between" spacing={2} sx={{ pb: 3 }}>
            <Box>
              <Typography sx={{ fontSize: "1.5rem", fontWeight: 900, color: "#111111", letterSpacing: "-0.03em" }}>
                Productos disponibles
              </Typography>
              <Typography sx={{ color: "#66706a", mt: 0.6, lineHeight: 1.7 }}>
                Filtra y explora las publicaciones activas de la plataforma.
              </Typography>
            </Box>
          </Stack>

          {error ? (
            <Paper elevation={0} sx={{ p: 3.2, borderRadius: "28px", backgroundColor: "rgba(255,255,255,0.92)", border: "1px solid rgba(30, 49, 38, 0.06)", boxShadow: "0 16px 34px rgba(0,0,0,0.045)", textAlign: "center", mb: 5 }}>
              <Typography sx={{ fontSize: "1.3rem", fontWeight: 900, color: "#151715", mb: 1 }}>No fue posible cargar la tienda</Typography>
              <Typography sx={{ color: "#6a726c", mb: 2 }}>{error}</Typography>
              <Button variant="contained" onClick={() => loadProducts(filters)} sx={{ borderRadius: "16px", textTransform: "none", backgroundColor: "#239b56" }}>
                Reintentar
              </Button>
            </Paper>
          ) : null}

          {!loading && !error && products.length === 0 ? (
            <Paper elevation={0} sx={{ p: 4, borderRadius: "30px", backgroundColor: "rgba(255,255,255,0.92)", border: "1px solid rgba(30, 49, 38, 0.06)", boxShadow: "0 16px 34px rgba(0,0,0,0.045)", textAlign: "center", mb: 5 }}>
              <Typography sx={{ fontSize: "1.5rem", fontWeight: 900, color: "#151715", mb: 1 }}>No encontramos productos con esos filtros</Typography>
              <Typography sx={{ color: "#6a726c", lineHeight: 1.7, maxWidth: { xs: 340, sm: 420, md: 520 }, mx: "auto", mb: 3 }}>Intenta limpiar los filtros o probar otra búsqueda.</Typography>
              <Button variant="contained" onClick={handleResetFilters} sx={{ borderRadius: "16px", textTransform: "none", backgroundColor: "#239b56" }}>Limpiar filtros</Button>
            </Paper>
          ) : null}

          <Box sx={{ pb: { xs: 4, md: 6 }, display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2, minmax(0, 1fr))", lg: "repeat(3, minmax(0, 1fr))" }, gap: 2.6 }}>
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </Box>
        </Container>
      </Box>
    </>
  );
}
