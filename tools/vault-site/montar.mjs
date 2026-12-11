#!/usr/bin/env node
// Monta o site do vault: exporta o HEAD da branch, tira o que não pode sair,
// gera o site com Quartz, confere vazamentos e cifra tudo em dist/.
import { execFileSync } from "node:child_process"
import crypto from "node:crypto"
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const AQUI = path.dirname(fileURLToPath(import.meta.url))
const RAIZ = path.resolve(AQUI, "../..")
const CACHE = path.join(AQUI, ".cache")
const QUARTZ = path.join(CACHE, "quartz")
const QUARTZ_TAG = "v4.5.2"
const CONTEUDO = path.join(CACHE, "conteudo")
const SITE = path.join(CACHE, "site")
const DIST = path.join(AQUI, "dist")
const ARQ_SENHA = path.join(AQUI, ".senha")
const ARQ_SAL = path.join(AQUI, ".sal")
const ITER = 600000
const LIMITE_VIDEO = 10 * 1024 * 1024

const MIDIA = new Set([".png", ".jpg", ".jpeg", ".gif", ".webp", ".svg", ".pdf", ".mp4", ".txt", ".csv"])
// Regras privadas de cada vault (fora do Git), em tools/vault-site/.privado.json:
// { "fora": ["^pasta/privada/"], "cortar": "termo|outro", "pastasSensiveis": ["pasta/privada"] }
//   fora: caminhos que não entram no site; cortar: linhas e seções com o termo são removidas,
//   e o termo não pode aparecer no site; pastasSensiveis: nomes, perfis e telefones dessas pastas são procurados no site.
const ARQ_PRIVADO = path.join(AQUI, ".privado.json")
const PRIV = { fora: [], cortar: "", pastasSensiveis: [], ...(fs.existsSync(ARQ_PRIVADO) ? JSON.parse(fs.readFileSync(ARQ_PRIVADO, "utf8")) : {}) }
const FORA = [
  ...PRIV.fora.map((r) => new RegExp(r, "i")),
  /(^|\/)node_modules\//,
  /(^|\/)dist\//,
  /(^|\/)dados\//,
  /^apps\/portal\/public\//,
  /^downloads\//,
  /^tools\/vault-site\//,
  /(^|\/)\.[^/]+/, // qualquer arquivo ou pasta oculta (.senha, .env, .obsidian, .github)
]
const RE_LEAD = PRIV.cortar ? new RegExp(PRIV.cortar, "i") : /(?!)/

const run = (cmd, args, opts = {}) => execFileSync(cmd, args, { stdio: "inherit", ...opts })
const sh = (cmd, args, opts = {}) =>
  execFileSync(cmd, args, { encoding: "utf8", maxBuffer: 1 << 28, ...opts })
const nfc = (s) => s.normalize("NFC")

function garantirQuartz() {
  if (!fs.existsSync(path.join(QUARTZ, "package.json"))) {
    fs.mkdirSync(CACHE, { recursive: true })
    run("git", ["clone", "-q", "--depth", "1", "--branch", QUARTZ_TAG, "https://github.com/jackyzha0/quartz", QUARTZ])
  }
  if (!fs.existsSync(path.join(QUARTZ, "node_modules"))) run("npm", ["ci"], { cwd: QUARTZ })
  for (const f of ["quartz.config.ts", "quartz.layout.ts"]) fs.copyFileSync(path.join(AQUI, f), path.join(QUARTZ, f))
}

function tunnel() {
  const t = process.env.VAULT_TUNNEL || (fs.existsSync(path.join(AQUI, ".tunnel")) ? fs.readFileSync(path.join(AQUI, ".tunnel"), "utf8") : "")
  return t.trim().replace(/\/+$/, "")
}

// Tira seções e linhas com os termos reservados.
function limpar(md) {
  const saida = []
  let cortando = 0
  for (const linha of md.split("\n")) {
    const h = /^(#{1,6})\s/.exec(linha)
    if (h) {
      if (cortando && h[1].length <= cortando) cortando = 0
      if (!cortando && RE_LEAD.test(linha)) cortando = h[1].length
    }
    if (cortando || RE_LEAD.test(linha)) continue
    saida.push(linha)
  }
  return saida.join("\n")
}

function exportar() {
  fs.rmSync(CONTEUDO, { recursive: true, force: true })
  fs.mkdirSync(CONTEUDO, { recursive: true })
  const arquivos = sh("git", ["-c", "core.quotepath=off", "ls-tree", "-r", "-z", "--long", "HEAD"], { cwd: RAIZ })
    .split("\0")
    .filter(Boolean)
    .map((l) => {
      const [meta, caminho] = l.split("\t")
      const [, , blob, tam] = meta.trim().split(/\s+/)
      return { caminho, blob, tam: Number(tam) }
    })
  const todos = new Set(arquivos.map((a) => nfc(a.caminho)))
  const pastas = new Set()
  for (const c of todos) for (let d = path.posix.dirname(c); d !== "."; d = path.posix.dirname(d)) pastas.add(d)
  const grandes = new Map()
  const entram = []
  for (const a of arquivos) {
    if (FORA.some((re) => re.test(nfc(a.caminho)))) continue
    const ext = path.extname(a.caminho).toLowerCase()
    if (ext === ".md") entram.push(a)
    else if (MIDIA.has(ext)) {
      if (ext === ".mp4" && a.tam > LIMITE_VIDEO) grandes.set(nfc(a.caminho), a.tam)
      else entram.push(a)
    }
  }
  const base = tunnel()
  const avisoVideo = (caminho) => {
    const mb = Math.round(grandes.get(caminho) / 1e6)
    const nome = path.basename(caminho)
    const m = /^examples\/(.+)$/.exec(caminho)
    return base && m
      ? `[Vídeo ${nome} (${mb} MB), aberto pela Central](${base}/v/0/${m[1].split("/").map(encodeURIComponent).join("/")})`
      : `Vídeo ${nome} (${mb} MB): fica só no repositório, em \`${caminho}\`.`
  }
  for (const a of entram) {
    let destino = a.caminho === "Home.md" ? "index.md" : a.caminho
    const alvo = path.join(CONTEUDO, destino)
    fs.mkdirSync(path.dirname(alvo), { recursive: true })
    const dados = execFileSync("git", ["cat-file", "blob", a.blob], { cwd: RAIZ, maxBuffer: 1 << 28 })
    if (!a.caminho.endsWith(".md")) {
      fs.writeFileSync(alvo, dados)
      continue
    }
    let md = limpar(dados.toString("utf8"))
    md = md.replace(/\[\[Home(\|[^\]]*)?\]\]/g, (_, r) => `[[index${r || "|Home"}]]`)
    const pasta = path.posix.dirname(a.caminho)
    const resolver = (ref) => {
      const limpo = nfc(decodeURI(ref.split("|")[0].split("#")[0].trim()))
      for (const c of [limpo, path.posix.normalize(path.posix.join(pasta, limpo))]) if (grandes.has(c)) return c
      return null
    }
    md = md.replace(/!\[\[([^\]]+\.mp4[^\]]*)\]\]/gi, (tudo, ref) => {
      const c = resolver(ref)
      return c ? avisoVideo(c) : tudo
    })
    md = md.replace(/\]\(([^)\s]+\.mp4)\)/gi, (tudo, ref) => {
      const c = resolver(ref)
      if (!c) return tudo
      const m = /^examples\/(.+)$/.exec(c)
      return base && m ? `](${base}/v/0/${m[1].split("/").map(encodeURIComponent).join("/")})` : `](#video-fora-do-site)`
    })
    // Links relativos viram caminhos a partir da raiz, que é como o Quartz resolve
    // (e continuam certos quando a nota é embutida em outra).
    md = md.replace(/(\]\()([^)\s]+)((?:\s+"[^"]*")?\))/g, (tudo, antes, ref, depois) => {
      if (/^([a-z][a-z0-9+.-]*:|#|\/)/i.test(ref)) return tudo
      const [semAncora, ...ancora] = ref.split("#")
      let limpo
      try {
        limpo = nfc(decodeURI(semAncora))
      } catch {
        return tudo
      }
      const c = path.posix.normalize(path.posix.join(pasta, limpo)).replace(/\/$/, "")
      if (c.startsWith("..") || !(todos.has(c) || pastas.has(c))) return tudo
      const novo = encodeURI(c === "Home.md" ? "index.md" : c) + (ancora.length ? "#" + ancora.join("#") : "")
      return antes + novo + depois
    })
    if (a.caminho === "Home.md" && !/^---\n[\s\S]*?\ntitle:/.test(md)) {
      md = md.startsWith("---\n") ? md.replace(/^---\n/, "---\ntitle: Home\n") : `---\ntitle: Home\n---\n${md}`
    }
    fs.writeFileSync(alvo, md)
  }
  return { notas: entram.filter((a) => a.caminho.endsWith(".md")).length, midias: entram.length, grandes: [...grandes.keys()] }
}

function listar(dir, base = dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name)
    if (e.isDirectory()) listar(p, base, out)
    else out.push(path.relative(base, p).split(path.sep).join("/"))
  }
  return out
}

// Procura no site em claro tudo o que não pode ser publicado.
function conferir() {
  const proibidos = [
    ...(PRIV.cortar ? [[RE_LEAD, "termo reservado"]] : []),
    [/(?<![A-Za-z0-9+\/=_-])(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,}|sk-[A-Za-z0-9_-]{24,}|AIza[0-9A-Za-z_-]{35}|xox[abprs]-[A-Za-z0-9-]{10,}|EAA[A-Za-z0-9]{40,}|-----BEGIN [A-Z ]*PRIVATE KEY)/, "formato de token ou chave"],
  ]
  const literais = new Map()
  // Senhas e segredos que existem na máquina (ignorados pelo Git).
  const segredos = sh("git", ["ls-files", "-z", "--others", "--ignored", "--exclude-standard", "--", ":(glob)**/.senha", ":(glob)**/.env", ":(glob)**/.env.*", ":(glob)**/.sal"], { cwd: RAIZ })
    .split("\0")
    .filter((f) => f && !f.includes("node_modules/") && fs.statSync(path.join(RAIZ, f)).isFile())
  for (const f of segredos) {
    for (const linha of fs.readFileSync(path.join(RAIZ, f), "utf8").split("\n")) {
      const v = linha.includes("=") && !f.endsWith(".senha") ? linha.slice(linha.indexOf("=") + 1) : linha
      const s = v.trim().replace(/^["']|["']$/g, "")
      if (s.length >= 8 && !/^(true|false|localhost|https?:\/\/(localhost|127\.0\.0\.1)[:/\d]*)$/i.test(s)) literais.set(s, `valor de ${f}`)
    }
  }
  // Nomes, perfis e telefones das pastas sensíveis que ainda estão no repositório.
  const leads = PRIV.pastasSensiveis.length
    ? sh("git", ["-c", "core.quotepath=off", "ls-tree", "-r", "--name-only", "HEAD", "--", ...PRIV.pastasSensiveis], { cwd: RAIZ }).split("\n").filter(Boolean)
    : []
  const fones = new Set()
  for (const f of leads) {
    const txt = sh("git", ["show", `HEAD:${f}`], { cwd: RAIZ })
    for (const m of txt.matchAll(/(?:\+?55[\s-]?)?\(?\d{2}\)?[\s-]?9?\d{4}[\s-]?\d{4}/g)) {
      const d = m[0].replace(/\D/g, "")
      if (d.length >= 10) fones.add(d.replace(/^55/, ""))
    }
    for (const m of txt.matchAll(/instagram\.com\/([A-Za-z0-9._]+)/g)) literais.set(m[1], "perfil de pasta sensível")
    const nome = /^Lead (.+)\.md$/.exec(path.basename(f))
    if (nome) literais.set(nome[1], "nome de pasta sensível")
  }
  const achados = []
  for (const rel of listar(SITE)) {
    if (RE_LEAD.test(nfc(rel))) achados.push(`${rel}: nome de arquivo`)
    if (!/\.(html|json|xml|txt|csv|js|css|md)$/i.test(rel)) continue
    const txt = fs.readFileSync(path.join(SITE, rel), "utf8")
    for (const [re, oque] of proibidos) if (re.test(txt)) achados.push(`${rel}: ${oque}`)
    for (const [lit, oque] of literais) if (txt.toLowerCase().includes(lit.toLowerCase())) achados.push(`${rel}: ${oque}`)
    if (fones.size) {
      const digitos = txt.replace(/[\s().+-]/g, "")
      for (const f of fones) if (digitos.includes(f)) achados.push(`${rel}: telefone de pasta sensível`)
    }
  }
  if (achados.length) {
    console.error("Conferência falhou. Nada foi cifrado nem publicado:\n" + [...new Set(achados)].slice(0, 40).join("\n"))
    process.exit(1)
  }
  return { literais: literais.size, fones: fones.size }
}

const TIPOS = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8", ".xml": "application/xml; charset=utf-8", ".txt": "text/plain; charset=utf-8", ".csv": "text/csv; charset=utf-8",
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".gif": "image/gif", ".webp": "image/webp",
  ".svg": "image/svg+xml", ".ico": "image/x-icon", ".pdf": "application/pdf", ".mp4": "video/mp4",
  ".woff": "font/woff", ".woff2": "font/woff2", ".ttf": "font/ttf", ".map": "application/json",
}

function segredo() {
  if (!fs.existsSync(ARQ_SENHA)) {
    fs.writeFileSync(ARQ_SENHA, crypto.randomBytes(18).toString("base64url") + "\n", { mode: 0o600 })
    console.log("Senha nova gerada em tools/vault-site/.senha")
  }
  if (!fs.existsSync(ARQ_SAL)) fs.writeFileSync(ARQ_SAL, crypto.randomBytes(16).toString("hex") + "\n", { mode: 0o600 })
  const senha = fs.readFileSync(ARQ_SENHA, "utf8").trim()
  const sal = fs.readFileSync(ARQ_SAL, "utf8").trim()
  if (senha.length < 16) throw new Error("A senha em .senha precisa ter 16 caracteres ou mais.")
  const bits = crypto.pbkdf2Sync(senha, Buffer.from(sal, "hex"), ITER, 64, "sha256")
  return { sal, chave: bits.subarray(0, 32), mac: bits.subarray(32) }
}

function cifrar(chave, iv, dados) {
  const c = crypto.createCipheriv("aes-256-gcm", chave, iv)
  return Buffer.concat([iv, c.update(dados), c.final(), c.getAuthTag()])
}

function empacotar() {
  const { sal, chave, mac } = segredo()
  fs.rmSync(DIST, { recursive: true, force: true })
  fs.mkdirSync(path.join(DIST, "d"), { recursive: true })
  const f = {}
  for (const rel of listar(SITE)) {
    const dados = fs.readFileSync(path.join(SITE, rel))
    const chaveCaminho = nfc(rel)
    const resumo = crypto.createHash("sha256").update(dados).digest("hex")
    const hmac = (rotulo) => crypto.createHmac("sha256", mac).update(`${rotulo}\0${chaveCaminho}\0${resumo}`).digest()
    // Nome e IV saem do conteúdo: arquivo igual gera cifra igual e o Firebase não reenvia.
    const id = hmac("id").toString("hex").slice(0, 32)
    fs.writeFileSync(path.join(DIST, "d", `${id}.bin`), cifrar(chave, hmac("iv").subarray(0, 12), dados))
    f[chaveCaminho] = [id, TIPOS[path.extname(rel).toLowerCase()] || "application/octet-stream"]
  }
  const manifesto = Buffer.from(JSON.stringify({ feito: new Date().toISOString(), f }))
  fs.writeFileSync(path.join(DIST, "d", "m.bin"), cifrar(chave, crypto.randomBytes(12), manifesto))
  const porta = fs.readFileSync(path.join(AQUI, "porta", "index.html"), "utf8").replace("__SAL__", sal).replace("__ITER__", String(ITER))
  fs.writeFileSync(path.join(DIST, "index.html"), porta)
  fs.copyFileSync(path.join(AQUI, "porta", "sw.js"), path.join(DIST, "sw.js"))
  fs.writeFileSync(path.join(DIST, "robots.txt"), "User-agent: *\nDisallow: /\n")
  return Object.keys(f).length
}

garantirQuartz()
const exp = exportar()
fs.rmSync(SITE, { recursive: true, force: true })
run("npx", ["quartz", "build", "-d", CONTEUDO, "-o", SITE], { cwd: QUARTZ })
const conf = conferir()
const total = empacotar()
console.log(`Notas: ${exp.notas}. Arquivos no site: ${total}, todos cifrados em dist/d.`)
console.log(`Conferência sem achados (${conf.literais} valores sensíveis e ${conf.fones} telefones procurados).`)
console.log(`Vídeos grandes fora do site: ${exp.grandes.length}.`)
