export async function onRequestGet({ env }) {
  const checks = { api: "ok", database: Boolean(env.DB), storage: Boolean(env.FILES) };
  if (env.DB) {
    try { await env.DB.prepare("SELECT 1").first(); checks.database = "ok"; }
    catch { checks.database = "error"; }
  }
  return Response.json({ name: "ZEXO API", status: checks.database === "error" ? "degraded" : "ok", checks });
}
