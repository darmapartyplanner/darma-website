/**
 * Cloudflare Worker for Darma Party Planner
 * Serves static SPA assets via env.ASSETS and provides /api/* backed by D1 (env.DB)
 * with HMAC-SHA256 Bearer token protection for admin endpoints.
 */

let schemaReady = false;

async function ensureSchema(db) {
  if (schemaReady) return;
  await db.batch([
    db.prepare(`
      CREATE TABLE IF NOT EXISTS packages (
        id TEXT PRIMARY KEY,
        payload TEXT NOT NULL,
        created_at INTEGER NOT NULL
      )
    `),
    db.prepare(`
      CREATE TABLE IF NOT EXISTS hidden_packages (
        id TEXT PRIMARY KEY
      )
    `),
    db.prepare(`
      CREATE TABLE IF NOT EXISTS bookings (
        id TEXT PRIMARY KEY,
        client TEXT NOT NULL,
        package_name TEXT NOT NULL,
        date_time TEXT NOT NULL,
        venue TEXT NOT NULL,
        team TEXT NOT NULL DEFAULT '3 Orang',
        status TEXT NOT NULL DEFAULT 'pending',
        notes TEXT NOT NULL DEFAULT '',
        created_at INTEGER NOT NULL
      )
    `),
    db.prepare(`
      CREATE TABLE IF NOT EXISTS admin_profile (
        id TEXT PRIMARY KEY,
        payload TEXT NOT NULL,
        updated_at INTEGER NOT NULL
      )
    `),
  ]);
  schemaReady = true;
}

function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      ...extraHeaders,
    },
  });
}

function statusLabelOf(status) {
  if (status === "confirmed") return "Terkonfirmasi";
  if (status === "done") return "Selesai";
  return "Menunggu DP";
}

function actionOf(status) {
  if (status === "done") return { actionLabel: "Lunas", actionType: "muted" };
  if (status === "confirmed") return { actionLabel: "Chat Klien", actionType: "primary" };
  return { actionLabel: "Follow Up WA", actionType: "secondary" };
}

function getSecret(env) {
  return env.AUTH_SECRET || "darma-padang-2026-hmac-secret";
}

async function signToken(payloadObj, secret) {
  const enc = new TextEncoder();
  const payloadB64 = btoa(JSON.stringify(payloadObj));
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(payloadB64));
  const sigB64 = btoa(String.fromCharCode(...new Uint8Array(sig)));
  return `${payloadB64}.${sigB64}`;
}

async function verifyToken(token, secret) {
  if (!token || !token.includes(".")) return null;
  const [payloadB64, sigB64] = token.split(".");
  if (!payloadB64 || !sigB64) return null;
  try {
    const enc = new TextEncoder();
    const key = await crypto.subtle.importKey(
      "raw",
      enc.encode(secret),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["verify"]
    );
    const sigBytes = Uint8Array.from(atob(sigB64), (c) => c.charCodeAt(0));
    const valid = await crypto.subtle.verify("HMAC", key, sigBytes, enc.encode(payloadB64));
    if (!valid) return null;
    const data = JSON.parse(atob(payloadB64));
    if (!data || (data.exp && Date.now() > data.exp)) return null;
    return data;
  } catch {
    return null;
  }
}

async function requireAdmin(request, env) {
  const auth = request.headers.get("authorization") || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7).trim() : "";
  const decoded = await verifyToken(token, getSecret(env));
  return decoded;
}

async function getActiveAdminPass(env) {
  const fallback = env.ADMIN_PASS || "darma@2026";
  if (!env.DB) return fallback;
  try {
    await ensureSchema(env.DB);
    const row = await env.DB.prepare("SELECT payload FROM admin_profile WHERE id = 'auth' LIMIT 1").first();
    if (row && row.payload) {
      const parsed = JSON.parse(row.payload);
      if (parsed && typeof parsed.password === "string" && parsed.password.length >= 6) {
        return parsed.password;
      }
    }
  } catch {
    // ignore
  }
  return fallback;
}

async function handleApi(request, env, url) {
  const path = url.pathname;
  const method = request.method.toUpperCase();

  if (path === "/api/auth/login" && method === "POST") {
    const body = await request.json().catch(() => ({}));
    const user = String(body.username || "").trim().toLowerCase();
    const pass = String(body.password || "");
    const expectedUser = (env.ADMIN_USER || "gagadarma").toLowerCase();
    const expectedPass = await getActiveAdminPass(env);
    const validUser = user === expectedUser || user === `${expectedUser}@darmapartyplanner.com`;
    if (!validUser || pass !== expectedPass) {
      return json({ ok: false, error: "Username atau kata sandi salah." }, 401);
    }
    const token = await signToken(
      { sub: expectedUser, exp: Date.now() + 1000 * 60 * 60 * 24 * 30 },
      getSecret(env)
    );
    return json({ ok: true, token });
  }

  if (!env.DB) {
    return json({ ok: false, unconfigured: true, error: "D1 binding (DB) not configured yet." }, 503);
  }

  await ensureSchema(env.DB);

  // Public bootstrap: only returns packages & hiddenIds (no private bookings)
  if (path === "/api/bootstrap" && method === "GET") {
    const [pkgRes, hidRes] = await env.DB.batch([
      env.DB.prepare("SELECT payload FROM packages ORDER BY created_at DESC"),
      env.DB.prepare("SELECT id FROM hidden_packages"),
    ]);

    const packages = (pkgRes.results || [])
      .map((r) => {
        try {
          return JSON.parse(r.payload);
        } catch {
          return null;
        }
      })
      .filter(Boolean);

    const hiddenIds = (hidRes.results || []).map((r) => r.id);
    return json({ ok: true, packages, hiddenIds });
  }

  // Public booking inquiry submission from ConsultSection
  if (path === "/api/bookings" && method === "POST") {
    const body = await request.json();
    const id = body.id || `bk-${Date.now()}`;
    const client = String(body.client || "Calon Klien").trim().slice(0, 120);
    const packageName = String(body.packageName || "Konsultasi Dekorasi").trim().slice(0, 160);
    const dateTime = String(body.dateTime || "Tanggal fleksibel").trim().slice(0, 80);
    const venue = String(body.venue || "Kota Padang").trim().slice(0, 140);
    const team = String(body.team || "3 Orang").trim().slice(0, 40);
    const isAdmin = await requireAdmin(request, env);
    const requestedStatus = String(body.status || "pending");
    const status =
      isAdmin && ["pending", "confirmed", "done"].includes(requestedStatus)
        ? requestedStatus
        : "pending";
    const notes = String(body.notes || "").trim().slice(0, 500);

    await env.DB.prepare(
      "INSERT INTO bookings (id, client, package_name, date_time, venue, team, status, notes, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)"
    )
      .bind(id, client, packageName, dateTime, venue, team, status, notes, Date.now())
      .run();

    return json(
      {
        ok: true,
        booking: {
          id,
          client,
          packageName,
          dateTime,
          venue,
          team,
          status,
          statusLabel: statusLabelOf(status),
          ...actionOf(status),
          notes,
        },
      },
      201
    );
  }

  // Admin-only routes below
  const admin = await requireAdmin(request, env);
  if (!admin) {
    return json({ ok: false, error: "Unauthorized" }, 401);
  }

  if (path === "/api/admin/bootstrap" && method === "GET") {
    const [bkRes, profRes] = await env.DB.batch([
      env.DB.prepare("SELECT * FROM bookings ORDER BY created_at DESC LIMIT 200"),
      env.DB.prepare("SELECT payload FROM admin_profile WHERE id = 'owner' LIMIT 1"),
    ]);

    const bookings = (bkRes.results || []).map((r) => ({
      id: r.id,
      client: r.client,
      packageName: r.package_name,
      dateTime: r.date_time,
      venue: r.venue,
      team: r.team,
      status: r.status,
      statusLabel: statusLabelOf(r.status),
      ...actionOf(r.status),
      notes: r.notes,
    }));

    let profile = null;
    if (profRes.results && profRes.results[0]) {
      try {
        profile = JSON.parse(profRes.results[0].payload);
      } catch {
        profile = null;
      }
    }

    return json({ ok: true, bookings, profile });
  }

  if (path === "/api/packages" && method === "POST") {
    const pkg = await request.json();
    if (!pkg || !pkg.id || !pkg.title) {
      return json({ ok: false, error: "Invalid package payload" }, 400);
    }
    await env.DB.prepare(
      "INSERT INTO packages (id, payload, created_at) VALUES (?, ?, ?) ON CONFLICT(id) DO UPDATE SET payload = excluded.payload"
    )
      .bind(pkg.id, JSON.stringify(pkg), Date.now())
      .run();
    return json({ ok: true, package: pkg }, 201);
  }

  if (path.startsWith("/api/packages/") && method === "DELETE") {
    const id = decodeURIComponent(path.slice("/api/packages/".length));
    if (!id) return json({ ok: false, error: "Missing package id" }, 400);
    await env.DB.batch([
      env.DB.prepare("DELETE FROM packages WHERE id = ?").bind(id),
      env.DB.prepare("INSERT OR IGNORE INTO hidden_packages (id) VALUES (?)").bind(id),
    ]);
    return json({ ok: true, id });
  }

  if (path.startsWith("/api/bookings/") && method === "PATCH") {
    const id = decodeURIComponent(path.slice("/api/bookings/".length));
    const body = await request.json();
    const status = body.status;
    if (!["pending", "confirmed", "done"].includes(status)) {
      return json({ ok: false, error: "Invalid status" }, 400);
    }
    await env.DB.prepare("UPDATE bookings SET status = ? WHERE id = ?").bind(status, id).run();
    return json({ ok: true, id, status, statusLabel: statusLabelOf(status), ...actionOf(status) });
  }

  if (path.startsWith("/api/bookings/") && method === "DELETE") {
    const id = decodeURIComponent(path.slice("/api/bookings/".length));
    if (!id) return json({ ok: false, error: "Missing booking id" }, 400);
    await env.DB.prepare("DELETE FROM bookings WHERE id = ?").bind(id).run();
    return json({ ok: true, id });
  }

  if (path === "/api/auth/change-password" && method === "POST") {
    const body = await request.json().catch(() => ({}));
    const currentPassword = String(body.currentPassword || "");
    const newPassword = String(body.newPassword || "");
    if (newPassword.length < 6) {
      return json({ ok: false, error: "Kata sandi baru minimal 6 karakter." }, 400);
    }
    const activePass = await getActiveAdminPass(env);
    if (currentPassword !== activePass) {
      return json({ ok: false, error: "Kata sandi saat ini tidak cocok." }, 400);
    }
    await env.DB.prepare(
      "INSERT INTO admin_profile (id, payload, updated_at) VALUES ('auth', ?, ?) ON CONFLICT(id) DO UPDATE SET payload = excluded.payload, updated_at = excluded.updated_at"
    )
      .bind(JSON.stringify({ password: newPassword }), Date.now())
      .run();
    return json({ ok: true });
  }

  if (path === "/api/profile" && method === "PUT") {
    const profile = await request.json();
    await env.DB.prepare(
      "INSERT INTO admin_profile (id, payload, updated_at) VALUES ('owner', ?, ?) ON CONFLICT(id) DO UPDATE SET payload = excluded.payload, updated_at = excluded.updated_at"
    )
      .bind(JSON.stringify(profile), Date.now())
      .run();
    return json({ ok: true, profile });
  }

  return json({ ok: false, error: "Not found" }, 404);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith("/api/")) {
      try {
        return await handleApi(request, env, url);
      } catch (err) {
        return json({ ok: false, error: err?.message || "Internal error" }, 500);
      }
    }
    return env.ASSETS.fetch(request);
  },
};
