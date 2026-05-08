import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Alert,
  Avatar,
  Box,
  Button,
  Chip,
  CircularProgress,
  Divider,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import ForumOutlinedIcon from "@mui/icons-material/ForumOutlined";
import InboxRoundedIcon from "@mui/icons-material/InboxRounded";
import SendRoundedIcon from "@mui/icons-material/SendRounded";
import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";
import { useNavigate } from "react-router-dom";
import StoreNavbar from "../components/Store/StoreNavbar";
import { apiRequest } from "../services/api";
import { getStoredUser } from "../services/authStorage";
import { resolveImageUrl } from "../utils/media";

export default function MessagesPage() {
  const navigate = useNavigate();
  const currentUser = getStoredUser();
  const messagesEndRef = useRef(null);

  const [conversations, setConversations] = useState([]);
  const [selectedConversationId, setSelectedConversationId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [reply, setReply] = useState("");
  const [loadingConversations, setLoadingConversations] = useState(true);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const selectedConversation = useMemo(() => {
    return conversations.find((item) => Number(item.id) === Number(selectedConversationId)) || null;
  }, [conversations, selectedConversationId]);

  const loadConversations = useCallback(async (preferredConversationId = null) => {
    try {
      setLoadingConversations(true);
      setError("");
      const data = await apiRequest("/conversations/me");
      const items = data.items || [];
      setConversations(items);

      if (items.length === 0) {
        setSelectedConversationId(null);
        return;
      }

      const preferredExists = preferredConversationId
        ? items.some((item) => Number(item.id) === Number(preferredConversationId))
        : false;

      setSelectedConversationId((current) => {
        const currentExists = items.some((item) => Number(item.id) === Number(current));
        if (preferredExists) return preferredConversationId;
        if (currentExists) return current;
        return items[0].id;
      });
    } catch (err) {
      setError(err.message || "No fue posible cargar tus conversaciones");
    } finally {
      setLoadingConversations(false);
    }
  }, []);

  const loadMessages = useCallback(async (conversationId) => {
    if (!conversationId) {
      setMessages([]);
      return;
    }

    try {
      setLoadingMessages(true);
      setError("");
      const data = await apiRequest(`/messages/conversation/${conversationId}`);
      setMessages(data.items || []);
    } catch (err) {
      setError(err.message || "No fue posible cargar los mensajes");
    } finally {
      setLoadingMessages(false);
    }
  }, []);

  useEffect(() => {
    loadConversations();
  }, [loadConversations]);

  useEffect(() => {
    loadMessages(selectedConversationId);
  }, [loadMessages, selectedConversationId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, selectedConversationId]);

  const handleSelectConversation = (conversationId) => {
    setSelectedConversationId(conversationId);
    setReply("");
  };

  const handleSendReply = async () => {
    if (!selectedConversation || !reply.trim()) return;

    try {
      setSending(true);
      setError("");
      await apiRequest("/messages", {
        method: "POST",
        body: JSON.stringify({
          conversationId: selectedConversation.id,
          message: reply.trim(),
        }),
      });

      setReply("");
      await loadMessages(selectedConversation.id);
      await loadConversations(selectedConversation.id);
    } catch (err) {
      setError(err.message || "No fue posible enviar el mensaje");
    } finally {
      setSending(false);
    }
  };

  const empty = !loadingConversations && conversations.length === 0;

  return (
    <>
      <StoreNavbar />
      <Box sx={{ minHeight: "100vh", backgroundColor: "#f4f5f2", position: "relative", overflowX: "hidden" }}>
        <Box sx={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 12% 18%, rgba(61, 145, 87, 0.10) 0%, rgba(61, 145, 87, 0.04) 18%, transparent 36%), radial-gradient(circle at 88% 12%, rgba(174, 216, 186, 0.45) 0%, rgba(174, 216, 186, 0.16) 22%, transparent 44%)", pointerEvents: "none" }} />

        <Box sx={{ maxWidth: "1380px", mx: "auto", px: { xs: 2, md: 3 }, py: { xs: 4, md: 5 }, position: "relative", zIndex: 1 }}>
          <Paper elevation={0} sx={{ p: { xs: 2.4, md: 3.2 }, borderRadius: "30px", backgroundColor: "rgba(255,255,255,0.92)", border: "1px solid rgba(30, 49, 38, 0.06)", boxShadow: "0 16px 34px rgba(0,0,0,0.045)", mb: 3 }}>
            <Chip label="Centro de mensajes" sx={{ mb: 1.3, borderRadius: "999px", backgroundColor: "#e5f3e8", color: "#239b56", fontWeight: 800 }} />
            <Typography sx={{ fontSize: { xs: "1.9rem", md: "2.35rem" }, fontWeight: 900, letterSpacing: "-0.04em", color: "#111111", lineHeight: 1.03 }}>Conversaciones</Typography>
            <Typography sx={{ color: "#66706a", mt: 1, lineHeight: 1.7, maxWidth: 820 }}>
              Aquí puedes ver los mensajes que enviaste como comprador y los mensajes que recibes como vendedor de tus productos.
            </Typography>
          </Paper>

          {error ? <Alert severity="error" sx={{ borderRadius: "18px", mb: 2.4 }}>{error}</Alert> : null}

          {loadingConversations ? (
            <Paper elevation={0} sx={{ p: 5, borderRadius: "30px", textAlign: "center", backgroundColor: "rgba(255,255,255,0.92)" }}>
              <CircularProgress sx={{ color: "#239b56" }} />
              <Typography sx={{ mt: 2, color: "#66706a", fontWeight: 800 }}>Cargando conversaciones...</Typography>
            </Paper>
          ) : null}

          {empty ? (
            <Paper elevation={0} sx={{ p: 4, borderRadius: "30px", backgroundColor: "rgba(255,255,255,0.92)", border: "1px solid rgba(30, 49, 38, 0.06)", boxShadow: "0 16px 34px rgba(0,0,0,0.045)", textAlign: "center" }}>
              <InboxRoundedIcon sx={{ fontSize: 54, color: "#239b56", mb: 1.5 }} />
              <Typography sx={{ fontSize: { xs: "1.25rem", sm: "1.5rem" }, fontWeight: 900, color: "#151715", mb: 1 }}>No hay conversaciones aún</Typography>
              <Typography sx={{ color: "#6a726c", lineHeight: 1.7, maxWidth: 560, mx: "auto", mb: 3 }}>
                Cuando contactes a un vendedor o un comprador te escriba por uno de tus productos, la conversación aparecerá aquí.
              </Typography>
              <Button variant="contained" onClick={() => navigate("/store")} sx={{ height: 52, px: 3.2, borderRadius: "18px", textTransform: "none", fontWeight: 800, backgroundColor: "#239b56", "&:hover": { backgroundColor: "#1f874a" } }}>Ir al catálogo</Button>
            </Paper>
          ) : null}

          {!loadingConversations && !empty ? (
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", lg: "390px 1fr" }, gap: 2.4, alignItems: "start" }}>
              <Paper elevation={0} sx={{ borderRadius: "30px", backgroundColor: "rgba(255,255,255,0.92)", border: "1px solid rgba(30, 49, 38, 0.06)", boxShadow: "0 16px 34px rgba(0,0,0,0.045)", overflow: "hidden" }}>
                <Box sx={{ p: 2.2 }}>
                  <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={1}>
                    <Typography sx={{ fontWeight: 900, color: "#111111", fontSize: "1.12rem" }}>Mis conversaciones</Typography>
                    <Chip label={conversations.length} size="small" sx={{ borderRadius: "999px", backgroundColor: "#e5f3e8", color: "#239b56", fontWeight: 900 }} />
                  </Stack>
                </Box>
                <Divider />

                <Stack sx={{ maxHeight: { xs: 420, lg: 690 }, overflowY: "auto", p: 1.2 }} spacing={1}>
                  {conversations.map((item) => {
                    const active = Number(item.id) === Number(selectedConversationId);
                    const otherUserName = getOtherUserName(item, currentUser);
                    const roleLabel = item.role === "seller" ? "Venta" : "Compra";

                    return (
                      <Paper
                        key={item.id}
                        elevation={0}
                        onClick={() => handleSelectConversation(item.id)}
                        sx={{
                          p: 1.4,
                          borderRadius: "22px",
                          cursor: "pointer",
                          backgroundColor: active ? "#e5f3e8" : "#ffffff",
                          border: active ? "1px solid rgba(35,155,86,0.32)" : "1px solid rgba(30, 49, 38, 0.06)",
                          transition: "0.18s ease",
                          "&:hover": { backgroundColor: active ? "#e5f3e8" : "#f7faf8" },
                        }}
                      >
                        <Stack direction="row" spacing={1.2} alignItems="center">
                          <Box sx={{ width: 64, height: 64, borderRadius: "18px", overflow: "hidden", backgroundColor: "#edf5ef", flexShrink: 0 }}>
                            <Box component="img" src={resolveImageUrl(item.productImage)} alt={item.productName} sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                          </Box>
                          <Box sx={{ minWidth: 0, flex: 1 }}>
                            <Stack direction="row" spacing={0.7} alignItems="center" sx={{ mb: 0.6 }}>
                              <Chip label={roleLabel} size="small" sx={item.role === "seller" ? chipSellerSx : chipBuyerSx} />
                              {item.unreadCount > 0 ? <Chip label={`${item.unreadCount} nuevo${item.unreadCount > 1 ? "s" : ""}`} size="small" sx={chipUnreadSx} /> : null}
                            </Stack>
                            <Typography noWrap sx={{ color: "#111111", fontWeight: 900, fontSize: "0.98rem" }}>{otherUserName}</Typography>
                            <Typography noWrap sx={{ color: "#239b56", fontWeight: 800, fontSize: "0.86rem" }}>{item.productName}</Typography>
                            <Typography noWrap sx={{ color: "#6a726c", fontSize: "0.84rem", mt: 0.4 }}>{item.lastMessage || "Sin mensajes"}</Typography>
                          </Box>
                        </Stack>
                      </Paper>
                    );
                  })}
                </Stack>
              </Paper>

              <Paper elevation={0} sx={{ borderRadius: "30px", backgroundColor: "rgba(255,255,255,0.94)", border: "1px solid rgba(30, 49, 38, 0.06)", boxShadow: "0 16px 34px rgba(0,0,0,0.045)", overflow: "hidden", minHeight: { xs: 620, lg: 720 }, display: "flex", flexDirection: "column" }}>
                {selectedConversation ? (
                  <>
                    <ConversationHeader conversation={selectedConversation} currentUser={currentUser} onViewProduct={() => navigate(`/producto/${selectedConversation.productId}`)} />
                    <Box sx={{ flex: 1, p: { xs: 1.6, md: 2.2 }, overflowY: "auto", background: "linear-gradient(180deg, #fbfdfb 0%, #f4f8f5 100%)" }}>
                      {loadingMessages ? (
                        <Stack alignItems="center" justifyContent="center" sx={{ minHeight: 320 }}>
                          <CircularProgress sx={{ color: "#239b56" }} />
                          <Typography sx={{ mt: 2, color: "#66706a", fontWeight: 800 }}>Cargando mensajes...</Typography>
                        </Stack>
                      ) : null}

                      {!loadingMessages && messages.length === 0 ? (
                        <Stack alignItems="center" justifyContent="center" sx={{ minHeight: 320, textAlign: "center" }}>
                          <ForumOutlinedIcon sx={{ fontSize: 52, color: "#239b56", mb: 1.4 }} />
                          <Typography sx={{ fontWeight: 900, fontSize: "1.2rem", color: "#151715" }}>Aún no hay mensajes</Typography>
                          <Typography sx={{ color: "#6a726c", mt: 0.8 }}>Escribe el primer mensaje para iniciar la conversación.</Typography>
                        </Stack>
                      ) : null}

                      <Stack spacing={1.4}>
                        {messages.map((item) => {
                          const mine = Number(item.senderId) === Number(currentUser?.id);
                          return (
                            <Stack key={item.id} direction="row" justifyContent={mine ? "flex-end" : "flex-start"}>
                              <Box sx={{ maxWidth: { xs: "88%", md: "72%" } }}>
                                <Stack direction="row" justifyContent={mine ? "flex-end" : "flex-start"} alignItems="center" spacing={0.7} sx={{ mb: 0.35 }}>
                                  {!mine ? <Avatar sx={{ width: 24, height: 24, fontSize: "0.75rem", bgcolor: "#e5f3e8", color: "#239b56", fontWeight: 900 }}>{getAvatarText(item.senderName)}</Avatar> : null}
                                  <Typography sx={{ color: "#7a837d", fontSize: "0.76rem", fontWeight: 800 }}>{mine ? "Tú" : item.senderName}</Typography>
                                </Stack>
                                <Paper elevation={0} sx={{ p: 1.45, borderRadius: mine ? "20px 20px 6px 20px" : "20px 20px 20px 6px", backgroundColor: mine ? "#239b56" : "#ffffff", color: mine ? "#ffffff" : "#2d352f", border: mine ? "none" : "1px solid rgba(30, 49, 38, 0.06)", boxShadow: mine ? "0 10px 22px rgba(35,155,86,0.18)" : "0 10px 22px rgba(0,0,0,0.035)" }}>
                                  <Typography sx={{ whiteSpace: "pre-wrap", lineHeight: 1.65, fontSize: "0.95rem" }}>{item.message}</Typography>
                                </Paper>
                                <Typography sx={{ color: "#8b948e", fontSize: "0.74rem", mt: 0.45, textAlign: mine ? "right" : "left", fontWeight: 700 }}>
                                  {formatDate(item.createdAt)}
                                </Typography>
                              </Box>
                            </Stack>
                          );
                        })}
                        <div ref={messagesEndRef} />
                      </Stack>
                    </Box>
                    <Box sx={{ p: { xs: 1.6, md: 2 }, borderTop: "1px solid rgba(30, 49, 38, 0.08)", backgroundColor: "#ffffff" }}>
                      <Stack direction={{ xs: "column", sm: "row" }} spacing={1.2} alignItems="stretch">
                        <TextField
                          fullWidth
                          multiline
                          maxRows={4}
                          placeholder="Escribe una respuesta..."
                          value={reply}
                          onChange={(event) => setReply(event.target.value)}
                          onKeyDown={(event) => {
                            if (event.key === "Enter" && !event.shiftKey) {
                              event.preventDefault();
                              handleSendReply();
                            }
                          }}
                          sx={{
                            "& .MuiOutlinedInput-root": {
                              borderRadius: "18px",
                              backgroundColor: "#eef5ef",
                              "& fieldset": { borderColor: "transparent" },
                              "&:hover fieldset": { borderColor: "transparent" },
                              "&.Mui-focused fieldset": { borderColor: "#239b56", borderWidth: "1.5px" },
                            },
                          }}
                        />
                        <Button variant="contained" startIcon={<SendRoundedIcon />} onClick={handleSendReply} disabled={sending || !reply.trim()} sx={{ minWidth: { xs: "100%", sm: 148 }, height: 56, borderRadius: "18px", textTransform: "none", fontWeight: 900, backgroundColor: "#239b56", "&:hover": { backgroundColor: "#1f874a" } }}>
                          {sending ? "Enviando" : "Responder"}
                        </Button>
                      </Stack>
                    </Box>
                  </>
                ) : null}
              </Paper>
            </Box>
          ) : null}
        </Box>
      </Box>
    </>
  );
}

function ConversationHeader({ conversation, currentUser, onViewProduct }) {
  const otherUserName = getOtherUserName(conversation, currentUser);
  const roleLabel = conversation.role === "seller" ? "Recibido como vendedor" : "Enviado como comprador";

  return (
    <Box sx={{ p: { xs: 1.6, md: 2.2 }, borderBottom: "1px solid rgba(30, 49, 38, 0.08)", backgroundColor: "#ffffff" }}>
      <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} alignItems={{ xs: "flex-start", sm: "center" }}>
        <Box sx={{ width: 78, height: 78, borderRadius: "22px", overflow: "hidden", backgroundColor: "#edf5ef", flexShrink: 0 }}>
          <Box component="img" src={resolveImageUrl(conversation.productImage)} alt={conversation.productName} sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
        </Box>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Stack direction="row" spacing={0.8} useFlexGap flexWrap="wrap" sx={{ mb: 0.8 }}>
            <Chip label={roleLabel} size="small" sx={conversation.role === "seller" ? chipSellerSx : chipBuyerSx} />
            <Chip label={otherUserName} size="small" sx={chipGraySx} />
          </Stack>
          <Typography sx={{ fontSize: { xs: "1.18rem", md: "1.45rem" }, fontWeight: 900, color: "#111111", letterSpacing: "-0.03em", lineHeight: 1.05 }}>{conversation.productName}</Typography>
          <Typography sx={{ color: "#6a726c", mt: 0.6, fontSize: "0.92rem" }}>
            {conversation.role === "seller" ? "Comprador" : "Vendedor"}: <strong>{otherUserName}</strong>
          </Typography>
        </Box>
        <Button variant="outlined" startIcon={<VisibilityRoundedIcon />} onClick={onViewProduct} sx={{ height: 46, borderRadius: "16px", textTransform: "none", fontWeight: 900, color: "#239b56", borderColor: "rgba(35,155,86,0.28)", "&:hover": { borderColor: "#239b56", backgroundColor: "#e5f3e8" } }}>
          Ver producto
        </Button>
      </Stack>
    </Box>
  );
}

function getOtherUserName(conversation, currentUser) {
  if (!conversation) return "Usuario";
  const currentId = Number(currentUser?.id);
  if (conversation.otherUserName) return conversation.otherUserName;
  if (currentId && Number(conversation.sellerId) === currentId) return conversation.buyerName || "Comprador";
  if (currentId && Number(conversation.buyerId) === currentId) return conversation.sellerName || conversation.seller || "Vendedor";
  return conversation.sellerName || conversation.seller || conversation.buyerName || "Usuario";
}

function getAvatarText(name) {
  if (!name) return "U";
  return name.split(" ").filter(Boolean).slice(0, 2).map((part) => part[0]?.toUpperCase()).join("");
}

function formatDate(value) {
  if (!value) return "";
  return new Date(value).toLocaleString("es-MX", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

const chipSellerSx = { borderRadius: "999px", backgroundColor: "#e5f3e8", color: "#239b56", fontWeight: 900 };
const chipBuyerSx = { borderRadius: "999px", backgroundColor: "#eef2ff", color: "#3747a6", fontWeight: 900 };
const chipUnreadSx = { borderRadius: "999px", backgroundColor: "#239b56", color: "#ffffff", fontWeight: 900 };
const chipGraySx = { borderRadius: "999px", backgroundColor: "#f3f4f6", color: "#4f5a53", fontWeight: 800 };
