import React, { useEffect, useState } from "react";
import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Snackbar,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import SendRoundedIcon from "@mui/icons-material/SendRounded";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../../../services/api";
import { isAuthenticated } from "../../../services/authStorage";

export default function ContactSellerDialog({ open, onClose, product }) {
  const navigate = useNavigate();
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [openSuccess, setOpenSuccess] = useState(false);

  useEffect(() => {
    if (open && product) {
      setMessage(
        `Hola, me interesa el producto "${product.name}". ¿Podrías compartirme más información?`
      );
      setError("");
    }
  }, [open, product]);

  if (!product) return null;

  const handleSend = async () => {
    if (!message.trim()) return;

    if (!isAuthenticated()) {
      navigate("/login", { state: { from: `/producto/${product.id}` } });
      return;
    }

    try {
      setLoading(true);
      setError("");
      await apiRequest("/conversations/start", {
        method: "POST",
        body: JSON.stringify({
          productId: product.id,
          message: message.trim(),
        }),
      });

      onClose();
      setOpenSuccess(true);
    } catch (err) {
      setError(err.message || "No fue posible enviar el mensaje");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={onClose}
        fullWidth
        maxWidth="sm"
        PaperProps={{
          sx: {
            borderRadius: "26px",
            p: 1,
          },
        }}
      >
        <DialogTitle sx={{ fontWeight: 900, fontSize: "1.4rem" }}>
          Contactar vendedor
        </DialogTitle>

        <DialogContent>
          <Stack spacing={2}>
            <Typography sx={{ color: "#5d645f", lineHeight: 1.7 }}>
              Estás enviando un mensaje sobre <strong>{product.name}</strong> a{" "}
              <strong>{product.seller}</strong>.
            </Typography>

            {error ? <Alert severity="error">{error}</Alert> : null}

            <TextField
              fullWidth
              multiline
              minRows={5}
              label="Mensaje"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "18px",
                  backgroundColor: "#eef5ef",
                  "& fieldset": {
                    borderColor: "transparent",
                  },
                  "&:hover fieldset": {
                    borderColor: "transparent",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#239b56",
                    borderWidth: "1.5px",
                  },
                },
              }}
            />
          </Stack>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={onClose} sx={{ textTransform: "none", fontWeight: 800 }}>
            Cancelar
          </Button>

          <Button
            variant="contained"
            startIcon={<SendRoundedIcon />}
            onClick={handleSend}
            disabled={loading}
            sx={{
              height: 48,
              px: 2.8,
              borderRadius: "16px",
              textTransform: "none",
              fontWeight: 800,
              backgroundColor: "#239b56",
              "&:hover": {
                backgroundColor: "#1f874a",
              },
            }}
          >
            {loading ? "Enviando..." : "Enviar mensaje"}
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={openSuccess}
        autoHideDuration={1400}
        onClose={() => setOpenSuccess(false)}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert severity="success" variant="filled" sx={{ borderRadius: "14px" }}>
          Mensaje enviado correctamente
        </Alert>
      </Snackbar>
    </>
  );
}
