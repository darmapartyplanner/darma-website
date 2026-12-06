/**
 * Client-side API bridge to Cloudflare Worker + D1 (/api/*).
 * Includes Bearer token handling for admin endpoints and silent fallback for local/offline mode.
 */

const ADMIN_TOKEN_KEY = "darma_admin_token_v1";

export function getAdminToken() {
  try {
    return (
      window.localStorage.getItem(ADMIN_TOKEN_KEY) ||
      window.sessionStorage.getItem(ADMIN_TOKEN_KEY) ||
      ""
    );
  } catch {
    return "";
  }
}

export function setAdminToken(token, rememberMe) {
  try {
    window.localStorage.removeItem(ADMIN_TOKEN_KEY);
    window.sessionStorage.removeItem(ADMIN_TOKEN_KEY);
    if (!token) return;
    if (rememberMe) {
      window.localStorage.setItem(ADMIN_TOKEN_KEY, token);
    } else {
      window.sessionStorage.setItem(ADMIN_TOKEN_KEY, token);
    }
  } catch {
    // ignore
  }
}

function authHeaders(extra = {}) {
  const token = getAdminToken();
  return token ? { ...extra, authorization: `Bearer ${token}` } : extra;
}

export async function loginAdminApi({ username, password }) {
  try {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    if (res.status === 404 || res.status === 405) {
      return { fallback: true };
    }
    const data = await res.json().catch(() => null);
    if (!res.ok) {
      return { ok: false, error: data?.error || "Username atau kata sandi salah." };
    }
    return { ok: true, token: data?.token || "" };
  } catch {
    return { fallback: true };
  }
}

export async function fetchBootstrap() {
  try {
    const res = await fetch("/api/bootstrap", { headers: { accept: "application/json" } });
    if (!res.ok) return null;
    const data = await res.json();
    return data?.ok ? data : null;
  } catch {
    return null;
  }
}

export async function fetchAdminBootstrap() {
  const token = getAdminToken();
  if (!token) return null;
  try {
    const res = await fetch("/api/admin/bootstrap", {
      headers: authHeaders({ accept: "application/json" }),
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data?.ok ? data : null;
  } catch {
    return null;
  }
}

export async function savePackageApi(pkg) {
  try {
    const res = await fetch("/api/packages", {
      method: "POST",
      headers: authHeaders({ "content-type": "application/json" }),
      body: JSON.stringify(pkg),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function deletePackageApi(id) {
  try {
    const res = await fetch(`/api/packages/${encodeURIComponent(id)}`, {
      method: "DELETE",
      headers: authHeaders(),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function createBookingApi(booking) {
  try {
    const res = await fetch("/api/bookings", {
      method: "POST",
      headers: authHeaders({ "content-type": "application/json" }),
      body: JSON.stringify(booking),
      keepalive: true,
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data?.booking || null;
  } catch {
    return null;
  }
}

export async function updateBookingStatusApi(id, status) {
  try {
    const res = await fetch(`/api/bookings/${encodeURIComponent(id)}`, {
      method: "PATCH",
      headers: authHeaders({ "content-type": "application/json" }),
      body: JSON.stringify({ status }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function saveProfileApi(profile) {
  try {
    const res = await fetch("/api/profile", {
      method: "PUT",
      headers: authHeaders({ "content-type": "application/json" }),
      body: JSON.stringify(profile),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function deleteBookingApi(id) {
  try {
    const res = await fetch(`/api/bookings/${encodeURIComponent(id)}`, {
      method: "DELETE",
      headers: authHeaders(),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function changePasswordApi({ currentPassword, newPassword }) {
  try {
    const res = await fetch("/api/auth/change-password", {
      method: "POST",
      headers: authHeaders({ "content-type": "application/json" }),
      body: JSON.stringify({ currentPassword, newPassword }),
    });
    const data = await res.json().catch(() => null);
    if (!res.ok) {
      return { ok: false, error: data?.error || "Gagal mengganti kata sandi." };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: "Koneksi gagal. Coba lagi." };
  }
}
