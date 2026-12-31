export async function onRequestGet({ request, env }) {
  const id = randomToken(18);
  await env.DB.prepare("INSERT INTO links (id, created_at) VALUES (?, ?)").bind(id, Date.now()).run();
  return Response.redirect(new URL("/Key/" + id, request.url), 302);
}
function randomToken(bytes) {
  return Array.from(crypto.getRandomValues(new Uint8Array(bytes)), b => b.toString(16).padStart(2,"0")).join("");
}