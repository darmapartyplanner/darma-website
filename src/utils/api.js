/**
 * Client-side API bridge to Cloudflare Worker + D1 (/api/*).
 * Fails silently when running without D1 binding so localStorage fallback remains seamless.
 */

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

export async function savePackageApi(pkg) {
  try {
    const res = await fetch("/api/packages", {
      method: "POST",
      headers: { "content-type": "application/json" },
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
      headers: { "content-type": "application/json" },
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
      headers: { "content-type": "application/json" },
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
      headers: { "content-type": "application/json" },
      body: JSON.stringify(profile),
    });
    return res.ok;
  } catch {
    return false;
  }
}
