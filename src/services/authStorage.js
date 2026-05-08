const ACCESS_TOKEN_KEY = "myfarm_access_token";
const REFRESH_TOKEN_KEY = "myfarm_refresh_token";
const USER_KEY = "myfarm_current_user";

export function saveAuthSession(data) {
  if (data?.accessToken) {
    localStorage.setItem(ACCESS_TOKEN_KEY, data.accessToken);
  }

  if (data?.refreshToken) {
    localStorage.setItem(REFRESH_TOKEN_KEY, data.refreshToken);
  }

  if (data?.user) {
    const normalizedUser = {
      ...data.user,
      fullName: data.user.name,
    };
    localStorage.setItem(USER_KEY, JSON.stringify(normalizedUser));
  }
}

export function getAccessToken() {
  return localStorage.getItem(ACCESS_TOKEN_KEY);
}

export function getRefreshToken() {
  return localStorage.getItem(REFRESH_TOKEN_KEY);
}

export function getStoredUser() {
  const raw = localStorage.getItem(USER_KEY);
  if (!raw) return null;

  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function isAuthenticated() {
  return Boolean(getAccessToken());
}

export function clearAuthSession() {
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
  localStorage.removeItem(USER_KEY);

  localStorage.removeItem("myfarm_auth_user");
  localStorage.removeItem("myfarm_user");
  localStorage.removeItem("currentUser");
  localStorage.removeItem("user");
}

export function setAccessToken(token) {
  if (!token) return;
  localStorage.setItem(ACCESS_TOKEN_KEY, token);
}
