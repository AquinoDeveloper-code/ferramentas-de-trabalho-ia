#!/usr/bin/env node
// Serve dist/ (já cifrado) em 127.0.0.1, com as mesmas regras do firebase.json:
// /d/ entrega os arquivos cifrados; qualquer outro caminho devolve a tela de senha.
import fs from "node:fs"
import http from "node:http"
import path from "node:path"
import { fileURLToPath } from "node:url"

const DIST = path.join(path.dirname(fileURLToPath(import.meta.url)), "dist")
const PORTA = Number(process.env.VAULT_PORTA || 4331)
const TIPOS = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".txt": "text/plain; charset=utf-8", ".bin": "application/octet-stream" }
const BASE = { "x-robots-tag": "noindex, nofollow", "x-frame-options": "DENY", "referrer-policy": "no-referrer" }

http
  .createServer((req, res) => {
    if (req.method !== "GET" && req.method !== "HEAD") return res.writeHead(405, BASE).end()
    const p = new URL(req.url, "http://x").pathname
    let nome = "index.html"
    if (/^\/d\/[a-z0-9]+\.bin$/.test(p)) nome = p.slice(1)
    else if (p.startsWith("/d/")) return res.writeHead(404, BASE).end()
    else if (p === "/sw.js" || p === "/robots.txt") nome = p.slice(1)
    const arq = path.join(DIST, nome)
    if (!fs.existsSync(arq)) return res.writeHead(404, BASE).end()
    const imutavel = nome.startsWith("d/") && nome !== "d/m.bin"
    res.writeHead(200, {
      ...BASE,
      "content-type": TIPOS[path.extname(nome)] || "application/octet-stream",
      "content-length": fs.statSync(arq).size,
      "cache-control": imutavel ? "public, max-age=31536000, immutable" : "no-cache",
    })
    if (req.method === "HEAD") return res.end()
    fs.createReadStream(arq).pipe(res)
  })
  .listen(PORTA, "127.0.0.1", () => console.log(`Vault cifrado em http://127.0.0.1:${PORTA}`))
