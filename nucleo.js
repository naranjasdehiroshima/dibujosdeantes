/* Núcleo compartido: red, archive.org, episodios, progreso. Lo usan index.html y tele.html */
"use strict";
/* ---------- modo niños (hasta 10 años) y modo mayores con contraseña ----------
   Para cambiar la contraseña: calcula el SHA-256 de la nueva (p. ej. en https://emn178.github.io/online-tools/sha256.html)
   y pon el resultado en CLAVE_SHA256. Es un candado sencillo para la familia, no una protección de verdad. */
const CLAVE_SHA256 = "282b826c468f0808bc45e081007ba24229219bee835a1082a8518bc2897b76ca";
const CANDADO = false;                                            // true: modo niños por defecto y contraseña para lo demás (desactivado por ahora)
const MAYORES = !CANDADO || (() => { try { return localStorage.getItem("dda:mayores") === CLAVE_SHA256; } catch { return false; } })();
const PARA_NINOS = e => !e || e === "TP" || e === "7";
const SALAS_MAYORES = ["canalplus", "mtv", "gramola", "scopitone", "laserdisc", "clasicos", "trailers"];
if (!MAYORES) {
  window.CATALOGO = (window.CATALOGO || []).filter(s => PARA_NINOS(s.edad));
  if (window.CINE) {
    const K = window.CINE;
    K.pelis = (K.pelis || []).filter(p => PARA_NINOS(p.edad));
    for (const k of ["trailers", "musica", "gramola", "laserdisc", "clasicos", "canalplus"]) K[k] = [];
    K.tele = (K.tele || []).filter(c => /anuncios|ejercicio/.test(c.id));
  }
}
async function entrarMayores(clave) {
  const h = [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(clave.trim())))].map(b => b.toString(16).padStart(2, "0")).join("");
  if (h !== CLAVE_SHA256) return false;
  try { localStorage.setItem("dda:mayores", h); } catch {}
  return true;
}
function salirMayores() { try { localStorage.removeItem("dda:mayores"); } catch {} location.href = "index.html"; }
const CAT_TODO = (window.CATALOGO || []);
const CAT = CAT_TODO.filter(s => !s.real);            // animación
const SERIES_REAL = CAT_TODO.filter(s => s.real);    // series de imagen real (sección aparte)
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const nat = (a, b) => String(a).localeCompare(String(b), "es", {numeric: true, sensitivity: "base"});
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};

const IDIOMAS = {es:"Castellano", ca:"Català", va:"Valencià", eu:"Euskera", gl:"Galego", "es-419":"Latino", ja:"Japonés", en:"Inglés", fr:"Francés", it:"Italiano"};
const SOPORTES = ["Blu-ray","DVD","LaserDisc","TV","Beta","VHS","VCD","Web"];
const IA_LANG = {spa:"es", cat:"ca", eng:"en", jpn:"ja", fre:"fr", fra:"fr", ita:"it", baq:"eu", eus:"eu", glg:"gl", Spanish:"es", Catalan:"ca", English:"en"};

/* ---------- red (fetch con JSONP de reserva) ---------- */
function jsonp(url) {
  return new Promise((ok, ko) => {
    const cb = "__cb" + Math.random().toString(36).slice(2);
    const s = document.createElement("script");
    const t = setTimeout(() => { cleanup(); ko(new Error("timeout")); }, 20000);
    function cleanup() { clearTimeout(t); delete window[cb]; s.remove(); }
    window[cb] = d => { cleanup(); ok(d); };
    s.onerror = () => { cleanup(); ko(new Error("red")); };
    s.src = url + (url.includes("?") ? "&" : "?") + "callback=" + cb;
    document.head.appendChild(s);
  });
}
async function getJSON(url) {
  try { const r = await fetch(url); if (!r.ok) throw new Error(r.status); return await r.json(); }
  catch (e) { return jsonp(url); }
}
const metaCache = new Map();
function iaMeta(id) {
  if (!metaCache.has(id)) metaCache.set(id, getJSON("https://archive.org/metadata/" + encodeURIComponent(id)).catch(e => { metaCache.delete(id); throw e; }));
  return metaCache.get(id);
}
async function iaSearch(q, rows = 200) {
  const fl = ["identifier","title","language","uploader","item_size","downloads","mediatype","year"].map(f => "fl[]=" + f).join("&");
  const d = await getJSON(`https://archive.org/advancedsearch.php?q=${encodeURIComponent(q)}&${fl}&rows=${rows}&sort[]=identifier+asc&output=json`);
  return (d.response && d.response.docs) || [];
}
const iaImg = id => `https://archive.org/services/img/${encodeURIComponent(id)}`;
const iaDl = (id, name) => `https://archive.org/download/${encodeURIComponent(id)}/${name.split("/").map(encodeURIComponent).join("/")}`;

/* ---------- archivos de un item → episodios ---------- */
const VID = /\.(mp4|m4v|mkv|webm|ogv|avi|mpe?g|vob|mov|flv|wmv|ts|m2ts)$/i;
const ISO = /\.(iso|img)$/i;
const canMKV = (() => { try { const v = document.createElement("video"); return !!(v.canPlayType('video/x-matroska; codecs="avc1"') || v.canPlayType("video/x-matroska") || /Chrome|Edg\//.test(navigator.userAgent)); } catch { return false; } })();
/* Chrome ya no pinta vídeo Theora (.ogv): suena pero la imagen sale negra. Se usa el .mp4 de archive.org si existe. */
const canTheora = (() => { try { return !!document.createElement("video").canPlayType('video/ogg; codecs="theora"'); } catch { return false; } })();
function jugable(name) {
  if (/\.ogv$/i.test(name)) return canTheora ? 2 : 0.5;
  if (/\.(mp4|m4v|webm)$/i.test(name)) return 2;
  if (/\.mkv$/i.test(name) && canMKV) return 1;
  return 0;
}
const RUIDO = /(remux|dvdrip|bdrip|brrip|webrip|hdtv|x26[45]|h\.?26[45]|1080p|720p|480p|micro ?hd|aleitorrent|centuryon|aniversario|e\.e\.|ed\.\d|ac3|aac|dual|multi)/i;
function limpiar(name, serie) {
  let b = name.split("/").pop().replace(/\.ia\.mp4$/i, "").replace(/\.[^.]+$/, "").replace(/_(512|256|64)kb$/i, "");
  b = b.replace(/\[[^\]]*\]/g, " ").replace(/_/g, " ").replace(/\s{2,}/g, " ").trim();
  let partes = b.split(/\s+-\s+/).map(s => s.trim()).filter(Boolean);
  if (partes.length > 1) {
    partes = partes.filter(p => !RUIDO.test(p));
    const st = (serie || "").toLowerCase().replace(/[^a-zà-ü0-9]/g, "");
    if (partes.length > 1 && st && partes[0].toLowerCase().replace(/[^a-zà-ü0-9]/g, "") === st) partes.shift();
  }
  return partes.join(" · ") || b;
}
function episodiosDeItem(id, meta, fuente, serieTitulo) {
  const minB = (fuente.minMB ?? 15) * 1048576;
  const grupos = new Map(), descargas = [];
  for (const f of (meta.files || [])) {
    const n = f.name || "";
    if (/\.thumbs\//.test(n) || /^__ia_thumb/.test(n)) continue;
    const size = +f.size || 0;
    if (ISO.test(n)) { descargas.push({name: n, size, url: iaDl(id, n)}); continue; }
    if (!VID.test(n)) continue;
    const key = n.replace(/\.ia\.mp4$/i, "").replace(/\.[^.\/]+$/, "").replace(/_(512|256|64)kb$/i, "");   /* x.ogv y x_512kb.mp4 son el mismo capítulo */
    if (!grupos.has(key)) grupos.set(key, []);
    grupos.get(key).push({name: n, size, url: iaDl(id, n), fmt: f.format || "", original: f.source === "original", jug: jugable(n)});
  }
  const eps = [];
  for (const [key, files] of grupos) {
    const max = Math.max(...files.map(f => f.size));
    if (max && max < minB) continue; // menús, avances, extras
    files.sort((a, b) => b.size - a.size);
    const orig = files.find(f => f.original) || files[0];
    eps.push({
      key: id + "/" + key, item: id, titulo: limpiar(orig.name, serieTitulo), files,
      original: orig, jugables: files.filter(f => f.jug).sort((a, b) => b.jug - a.jug)
    });
  }
  eps.sort((a, b) => nat(a.key, b.key));
  return {eps, descargas};
}

/* ---------- progreso ---------- */
const PROG = "dda:prog";
function progreso() { return store.get(PROG, {}); }
function guardarProg(ep, t, d, ctx) {
  const p = progreso();
  p[ep.key] = {t, d, ts: Date.now(), titulo: ep.titulo, serie: ctx.serie.id, fuente: ctx.fi};
  const ks = Object.keys(p); if (ks.length > 600) { ks.sort((a, b) => p[a].ts - p[b].ts).slice(0, 100).forEach(k => delete p[k]); }
  store.set(PROG, p);
}

/* ---------- extras locales (ids añadidos desde "Buscar más partes") ---------- */
const EXTRA = "dda:extra";
const extras = (sid, fi) => (store.get(EXTRA, {})[sid + "#" + fi] || []);
function setExtras(sid, fi, ids) { const e = store.get(EXTRA, {}); e[sid + "#" + fi] = ids; store.set(EXTRA, e); }

/* ---------- utilidades de catálogo ---------- */
const idiomasDe = s => [...new Set(s.fuentes.flatMap(f => f.idioma || []))];
const soportesDe = s => [...new Set(s.fuentes.map(f => f.soporte).filter(Boolean))].sort((a, b) => SOPORTES.indexOf(a) - SOPORTES.indexOf(b));
function primerArchive(s) { for (const f of s.fuentes) if (f.tipo === "archive" && f.ids && f.ids[0]) return f.ids[0]; return null; }
function primerYT(s) { for (const f of s.fuentes) { if (f.tipo === "youtube-videos" && f.ids?.[0]) return f.ids[0]; } return null; }
function portada(s) {
  if (s.cartel) return s.cartel;                                  // cartel o carátula con el título (Wikipedia)
  if (s.portada) return s.portada;
  const a = primerArchive(s); if (a) return iaImg(a);
  const y = primerYT(s); if (y) return `https://i.ytimg.com/vi/${y}/hqdefault.jpg`;
  return null;
}
const COLORES = ["#f2b134","#e0573b","#5fb3c9","#8cc265","#d98bb5","#e8925a"];
function color(t) { let h = 0; for (const c of t) h = (h * 31 + c.charCodeAt(0)) >>> 0; return COLORES[h % COLORES.length]; }
const EDADES = {TP: "Para todos los públicos", "7": "No recomendada para menores de 7 años", "12": "No recomendada para menores de 12 años", "16": "No recomendada para menores de 16 años", "18": "No recomendada para menores de 18 años"};
const edadNum = e => e === "TP" ? 0 : +e || 0;
function edadHTML(s) { return s.edad ? `<span class="edad e${esc(s.edad)}" title="${esc(EDADES[s.edad] || "")}">${s.edad === "TP" ? "TP" : esc(s.edad)}</span>` : ""; }
function thumbHTML(s, cls = "thumb") {
  const p = portada(s);
  const rotulo = p && !s.cartel ? `<div class="rotulo">${esc(s.titulo)}</div>` : "";   // fotograma suelto: se le pone el título encima
  return `<div class="${cls}${s.cartel ? " cartel" : ""}" style="background-color:${color(s.titulo)}${p ? `;background-image:url('${esc(p)}')` : ""}">${p ? rotulo : `<div class="ph">${esc(s.titulo)}</div>`}${edadHTML(s)}</div>`;
}
function badges(langs, sops) {
  return `<div class="badges">${langs.map(l => `<span class="b ${esc(l)}">${esc(IDIOMAS[l] || l)}</span>`).join("")}${sops.map(x => `<span class="b sop">${esc(x)}</span>`).join("")}</div>`;
}


/* ---------- cargar los episodios de una fuente (para la tele) ---------- */
async function cargarEpisodios(serie, fi) {
  const f = serie.fuentes[fi];
  if (f.tipo === "youtube-lista") return {tipo: "ytlista", lista: f.id, eps: []};
  if (f.tipo === "okru-videos") return {tipo: "ok", eps: (f.ids || []).map((id, i) => ({key: "ok:" + id, ok: id, titulo: (f.titulos && f.titulos[i]) || "Vídeo " + (i + 1), item: "ok.ru"}))};
  if (f.tipo === "dailymotion-videos") return {tipo: "dm", eps: (f.ids || []).map((id, i) => ({key: "dm:" + id, dm: id, titulo: (f.titulos && f.titulos[i]) || "Vídeo " + (i + 1), item: "Dailymotion"}))};
  if (f.tipo === "mixto") return {tipo: "mixto", eps: (f.items || []).map((x, i) => x.ok ? {key: "ok:" + x.ok, ok: x.ok, titulo: x.titulo || "Vídeo " + (i + 1), item: "ok.ru"} : {key: "yt:" + x.yt, yt: x.yt, titulo: x.titulo || "Vídeo " + (i + 1), item: "YouTube"})};
  if (f.tipo === "youtube-videos") return {tipo: "yt", eps: (f.ids || []).map((id, i) => ({key: "yt:" + id, yt: id, titulo: (f.titulos && f.titulos[i]) || "Vídeo " + (i + 1), item: "YouTube"}))};
  if (f.tipo === "mp4-videos") return {tipo: "archive", eps: (f.urls || []).map((u, i) => {   /* .mp4 directo (p. ej. 3Cat) */
    const j = {name: (f.titulos && f.titulos[i] || "video") + ".mp4", size: 0, url: u, fmt: "MPEG4", jug: 2};
    return {key: "mp4:" + u, item: f.nombre || "", titulo: (f.titulos && f.titulos[i]) || "Vídeo " + (i + 1), files: [j], original: j, jugables: [j]};
  })};
  if (f.tipo === "youtube-busqueda") return {tipo: "nada", eps: []};
  let ids = f.tipo === "archive-busqueda" ? (await iaSearch(f.q, 500)).map(d => d.identifier).sort(nat) : [...(f.ids || [])];
  ids = [...new Set([...ids, ...extras(serie.id, fi)])];
  const metas = await Promise.all(ids.map(id => iaMeta(id).then(m => ({id, m})).catch(() => ({id, m: null}))));
  const eps = [];
  for (const {id, m} of metas) if (m && m.files) eps.push(...episodiosDeItem(id, m, f, serie.titulo).eps.filter(e => e.jugables.length));
  return {tipo: "archive", eps};
}
function candidatosDe(ep, calidad) {
  return [...ep.jugables].sort((a, b) => (b.jug - a.jug) || (calidad === "alta" ? b.size - a.size : a.size - b.size));
}
const decadaDe = s => { const y = s.emision || s.anyo || 0; return y >= 2000 ? 100 : (Math.floor(y / 10) * 10) % 100; };
const nombreDecada = e => e === 100 ? "2000" : String(e);
const sintonizable = s => s.fuentes.some(f => f.tipo !== "youtube-busqueda");
