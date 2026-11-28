const json = (data, status = 200) => Response.json(data, { status, headers: { "Cache-Control": "public, max-age=30" } });

export async function onRequestGet({ request, env }) {
  if (!env.DB) return json({ items: [], configured: false, message: "D1 binding DB is not configured yet." });
  const url = new URL(request.url);
  const category = url.searchParams.get("category");
  const q = (url.searchParams.get("q") || "").trim().slice(0, 80);
  const limit = Math.min(Math.max(Number(url.searchParams.get("limit")) || 24, 1), 60);
  const where = ["status = 'published'"];
  const values = [];
  if (category && ["mod", "modpack", "resource-pack", "world"].includes(category)) {
    where.push("category = ?"); values.push(category);
  }
  if (q) { where.push("(title LIKE ? OR description LIKE ?)"); values.push(`%${q}%`, `%${q}%`); }
  const sql = `SELECT id,title,description,category,game_version,author,source,image_key,file_name,file_size,downloads,created_at FROM mods WHERE ${where.join(" AND ")} ORDER BY created_at DESC LIMIT ?`;
  values.push(limit);
  try {
    const result = await env.DB.prepare(sql).bind(...values).all();
    return json({ items: result.results || [], configured: true });
  } catch {
    return json({ items: [], configured: true, error: "Catalog database is not initialized. Apply schema.sql to D1." }, 503);
  }
}
