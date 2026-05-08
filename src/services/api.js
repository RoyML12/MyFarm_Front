import {
  clearAuthSession,
  getAccessToken,
  getRefreshToken,
  saveAuthSession,
  setAccessToken,
} from "./authStorage";

const DEFAULT_API_URL = "http://localhost:8000/api/v1";
const API_URL = (import.meta.env.VITE_API_URL || DEFAULT_API_URL).replace(/\/$/, "");

export class ApiError extends Error {
  constructor(message, status, payload = null) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.payload = payload;
  }
}

async function parseBody(response) {
  const text = await response.text();
  if (!text) return null;

  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

function buildHeaders(options = {}, token = null) {
  const headers = new Headers(options.headers || {});

  if (!(options.body instanceof FormData) && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  return headers;
}

async function handleResponse(response) {
  const payload = await parseBody(response);

  if (response.ok) {
    return payload;
  }

  const message =
    payload?.detail ||
    payload?.message ||
    (typeof payload === "string" && payload) ||
    "Ocurrió un error al procesar la solicitud";

  throw new ApiError(message, response.status, payload);
}

async function refreshSession() {
  const refreshToken = getRefreshToken();
  if (!refreshToken) {
    clearAuthSession();
    throw new ApiError("Tu sesión expiró. Inicia sesión nuevamente.", 401);
  }

  const response = await fetch(`${API_URL}/auth/refresh`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ refreshToken }),
  });

  const data = await handleResponse(response);
  saveAuthSession(data);
  setAccessToken(data.accessToken);
  return data.accessToken;
}

export async function publicRequest(endpoint, options = {}) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: buildHeaders(options),
  });

  return handleResponse(response);
}

export async function apiRequest(endpoint, options = {}) {
  const token = getAccessToken();

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: buildHeaders(options, token),
  });

  if (response.status !== 401) {
    return handleResponse(response);
  }

  const newAccessToken = await refreshSession();

  const retryResponse = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: buildHeaders(options, newAccessToken),
  });

  return handleResponse(retryResponse);
}

export function getApiBaseUrl() {
  return API_URL;
}

export function getApiOrigin() {
  return API_URL.replace(/\/api\/v1$/, "");
}
