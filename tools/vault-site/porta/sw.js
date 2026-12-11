// Decifra o site no navegador. Sem a chave guardada, tudo passa direto para a rede
// e o servidor só devolve a tela de senha.
const BANCO = "vault"
let chave = null
let manifesto = null
let manifestoEm = 0

self.addEventListener("install", () => self.skipWaiting())
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()))

function banco() {
  return new Promise((ok, erro) => {
    const r = indexedDB.open(BANCO, 1)
    r.onupgradeneeded = () => r.result.createObjectStore("k")
    r.onsuccess = () => ok(r.result)
    r.onerror = () => erro(r.error)
  })
}
async function guardado(modo, fn) {
  const db = await banco()
  return new Promise((ok, erro) => {
    const t = db.transaction("k", modo)
    const r = fn(t.objectStore("k"))
    t.oncomplete = () => ok(r.result)
    t.onerror = () => erro(t.error)
  })
}
async function esquecer() {
  chave = null
  manifesto = null
  await guardado("readwrite", (s) => s.delete("chave"))
}
async function decifrar(buf) {
  return crypto.subtle.decrypt({ name: "AES-GCM", iv: buf.slice(0, 12) }, chave, buf.slice(12))
}
async function lerManifesto(renovar) {
  if (manifesto && !(renovar && Date.now() - manifestoEm > 30000)) return manifesto
  const r = await fetch("/d/m.bin", { cache: "no-cache" })
  if (!r.ok) throw new Error("manifesto indisponível")
  manifesto = JSON.parse(new TextDecoder().decode(await decifrar(await r.arrayBuffer()))).f
  manifestoEm = Date.now()
  return manifesto
}

self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url)
  if (u.origin !== location.origin || e.request.method !== "GET") return
  if (u.pathname.startsWith("/d/") || u.pathname === "/sw.js") return
  e.respondWith(responder(e.request, u))
})

async function responder(req, u) {
  if (u.pathname === "/__sair") {
    await esquecer()
    return Response.redirect("/", 302)
  }
  if (!chave) chave = await guardado("readonly", (s) => s.get("chave")).catch(() => null)
  if (!chave) return fetch(req)
  let m
  try {
    m = await lerManifesto(req.mode === "navigate")
  } catch (erro) {
    // Senha trocada na última publicação: volta para a tela de senha.
    if (erro.name === "OperationError") await esquecer()
    return fetch(req)
  }
  let p
  try {
    p = decodeURIComponent(u.pathname)
  } catch {
    p = u.pathname
  }
  p = p.replace(/^\/+/, "").normalize("NFC")
  const semBarra = p.replace(/\/+$/, "")
  const tentativas = [p, semBarra + ".html", (semBarra ? semBarra + "/" : "") + "index.html"]
  let item = null
  for (const t of tentativas) if (t && m[t]) { item = m[t]; break }
  let status = 200
  if (!item) {
    item = m["404.html"]
    status = 404
    if (!item) return new Response("Não encontrado", { status: 404 })
  }
  const r = await fetch("/d/" + item[0] + ".bin")
  if (!r.ok) return new Response("Arquivo indisponível", { status: 502 })
  let corpo
  try {
    corpo = await decifrar(await r.arrayBuffer())
  } catch {
    return new Response("Não foi possível abrir o arquivo", { status: 500 })
  }
  const cab = { "content-type": item[1], "cache-control": "no-store", "accept-ranges": "bytes", "x-robots-tag": "noindex" }
  const faixa = /^bytes=(\d*)-(\d*)$/.exec(req.headers.get("range") || "")
  if (faixa && status === 200 && (faixa[1] || faixa[2])) {
    const total = corpo.byteLength
    let ini = faixa[1] ? Number(faixa[1]) : Math.max(0, total - Number(faixa[2]))
    let fim = faixa[1] && faixa[2] ? Math.min(Number(faixa[2]), total - 1) : total - 1
    if (ini >= total || ini > fim) return new Response(null, { status: 416, headers: { "content-range": `bytes */${total}` } })
    cab["content-range"] = `bytes ${ini}-${fim}/${total}`
    return new Response(corpo.slice(ini, fim + 1), { status: 206, headers: cab })
  }
  return new Response(corpo, { status, headers: cab })
}
