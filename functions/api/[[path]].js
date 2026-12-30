function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}

export async function onRequest(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const path = url.pathname.replace(/^\/api\/?/, "");

  if (!env.DB) return json({ ok: false, error: "Datenbank DB ist noch nicht verbunden" }, 503);

  try {
    if (request.method === "GET" && (path === "" || path === "health")) {
      const row = await env.DB.prepare("SELECT COUNT(*) AS users FROM users").first();
      return json({ ok: true, app: "Flivanto", database: "connected", users: row.users });
    }

    if (request.method === "GET" && path === "profiles") {
      const { results } = await env.DB.prepare(
        `SELECT u.id, u.username, u.display_name, u.bio, u.city, p.looking_for, p.interests
         FROM users u LEFT JOIN profiles p ON p.user_id = u.id
         WHERE COALESCE(p.is_visible, 1) = 1 ORDER BY u.id`
      ).all();
      return json({ ok: true, profiles: results });
    }

    if (request.method === "POST" && path === "users") {
      const body = await request.json();
      if (!body.username || !body.display_name) return json({ ok: false, error: "username und display_name fehlen" }, 400);
      const result = await env.DB.prepare(
        "INSERT INTO users (username, display_name, email, bio, city) VALUES (?, ?, ?, ?, ?)"
      ).bind(body.username, body.display_name, body.email || null, body.bio || null, body.city || null).run();
      return json({ ok: true, id: result.meta.last_row_id }, 201);
    }

    if (request.method === "POST" && path === "messages") {
      const body = await request.json();
      if (!body.sender_id || !body.receiver_id || !body.body) return json({ ok: false, error: "sender_id, receiver_id und body fehlen" }, 400);
      const result = await env.DB.prepare(
        "INSERT INTO messages (match_id, sender_id, receiver_id, body) VALUES (?, ?, ?, ?)"
      ).bind(body.match_id || null, body.sender_id, body.receiver_id, body.body).run();
      return json({ ok: true, id: result.meta.last_row_id }, 201);
    }

    return json({ ok: false, error: "Route nicht gefunden" }, 404);
  } catch (error) {
    return json({ ok: false, error: String(error.message || error) }, 500);
  }
}
