/**
 * Cloudflare Worker for Darma Party Planner
 * Serves static SPA assets via env.ASSETS and provides /api/* backed by D1 (env.DB).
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

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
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

async function handleApi(request, env, url) {
  if (!env.DB) {
    return json({ ok: false, unconfigured: true, error: "D1 binding (DB) not configured yet." }, 503);
  }

  await ensureSchema(env.DB);
  const path = url.pathname;
  const method = request.method.toUpperCase();

  if (path === "/api/bootstrap" && method === "GET") {
    const [pkgRes, hidRes, bkRes, profRes] = await env.DB.batch([
      env.DB.prepare("SELECT payload FROM packages ORDER BY created_at DESC"),
      env.DB.prepare("SELECT id FROM hidden_packages"),
      env.DB.prepare("SELECT * FROM bookings ORDER BY created_at DESC"),
      env.DB.prepare("SELECT payload FROM admin_profile WHERE id = 'owner' LIMIT 1"),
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

    return json({ ok: true, packages, hiddenIds, bookings, profile });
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

  if (path === "/api/bookings" && method === "POST") {
    const body = await request.json();
    const id = body.id || `bk-${Date.now()}`;
    const client = String(body.client || "Calon Klien").trim();
    const packageName = String(body.packageName || "Konsultasi Dekorasi").trim();
    const dateTime = String(body.dateTime || "Tanggal fleksibel").trim();
    const venue = String(body.venue || "Kota Padang").trim();
    const team = String(body.team || "3 Orang").trim();
    const status = body.status || "pending";
    const notes = String(body.notes || "").trim();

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
