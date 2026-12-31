export async function onRequestPost({ request, env }) {
  try {
    const body = await request.json();
    const linkId = String(body.linkId || "");
    if (!/^[a-f0-9]{36}$/.test(linkId)) return json({error:"Invalid link."},400);
    const link = await env.DB.prepare("SELECT id FROM links WHERE id = ?").bind(linkId).first();
    if (!link) return json({error:"Link not found."},404);
    const key = "LOGSUN-" + randomToken(24).toUpperCase();
    const hash = await sha256(key);
    await env.DB.prepare("INSERT INTO keys (key_hash, link_id, created_at, revoked) VALUES (?, ?, ?, 0)").bind(hash,linkId,Date.now()).run();
    return json({key});
  } catch { return json({error:"Unable to generate key."},500); }
}
function randomToken(bytes){return Array.from(crypto.getRandomValues(new Uint8Array(bytes)),b=>b.toString(16).padStart(2,"0")).join("")}
async function sha256(s){const d=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s));return Array.from(new Uint8Array(d),b=>b.toString(16).padStart(2,"0")).join("")}
function json(data,status=200){return new Response(JSON.stringify(data),{status,headers:{"content-type":"application/json","cache-control":"no-store"}})}