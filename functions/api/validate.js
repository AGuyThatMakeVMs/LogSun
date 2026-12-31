export async function onRequestPost({ request, env }) {
  try {
    const body = await request.json();
    const key = typeof body.key === "string" ? body.key.trim() : "";
    if (!key || key.length > 128) return json({valid:false},400);
    const hash = await sha256(key);
    const row = await env.DB.prepare("SELECT key_hash FROM keys WHERE key_hash = ? AND revoked = 0").bind(hash).first();
    return json({valid:!!row});
  } catch { return json({valid:false},400); }
}
async function sha256(s){const d=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s));return Array.from(new Uint8Array(d),b=>b.toString(16).padStart(2,"0")).join("")}
function json(data,status=200){return new Response(JSON.stringify(data),{status,headers:{"content-type":"application/json","cache-control":"no-store"}})}