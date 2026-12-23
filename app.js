/* ARCHIVO 90 STUDIO · Comportamiento
   1 Utilidades  2 WhatsApp  3 Catálogo  4 Modal y galería  5 Tallas  6 Hero con scroll  7 Entradas y menú */
"use strict";
{
/* 1 · UTILIDADES -------------------------------------------------- */
const $ = (s, p = document) => p.querySelector(s);
const $$ = (s, p = document) => [...p.querySelectorAll(s)];
const nodo = (tag, clase, texto) => { const n = document.createElement(tag); if (clase) n.className = clase; if (texto != null) n.textContent = texto; return n; };
const quieto = matchMedia("(prefers-reduced-motion: reduce)");
document.documentElement.classList.add("js");

/* 2 · WHATSAPP ---------------------------------------------------- */
const enlaceWa = texto => `https://wa.me/${TIENDA.whatsapp}?text=${encodeURIComponent(texto)}`;
const textoDorsal = d => d.lisa ? "Lisa / sin dorsal" : d.libre ? "a elección" : `${d.nombre} #${d.numero}`;
const nombreDe = c => `${c.equipo} ${c.temporada} (${c.detalle})`;

/*-------------------- MENSAJE PERSONALIZADP DE WHATS ------------------*/

const pedido = (c, dorsal) => enlaceWa(`Hola Archivo 90 Studio, quiero pedir de la ${TIENDA.coleccion}: ${nombreDe(c)}, ${c.version}, talla ${c.talla}, dorsal ${dorsal}.`);
$$("[data-wa=hola]").forEach(a => a.href = enlaceWa("Hola Archivo 90 Studio, quiero información de la " + TIENDA.coleccion + "."));

/*-------------------------------------------------------------------- */

/* Segmentos (radios con forma de selector) */
function segmento(caja, nombre, opciones, elegido, alCambiar) {
  caja.replaceChildren(...opciones.map(([valor, texto]) => {
    const l = nodo("label"), i = nodo("input");
    i.type = "radio"; i.name = nombre; i.value = valor; i.checked = valor === elegido;
    i.addEventListener("change", () => alCambiar(valor));
    l.append(i, texto); return l;
  }));
}
const marcar = (nombre, valor) => { const i = $$(`input[name="${nombre}"]`).find(i => i.value === valor); if (i) i.checked = true; };

/* 3 · CATÁLOGO ---------------------------------------------------- */
const NS = "http://www.w3.org/2000/svg";
/* Dorsal impreso sobre la camiseta oscura (respaldo mientras no hay foto) */
function pintaDorsal(svg, d) {
  svg.replaceChildren();
  const nombre = (d.nombre || "").trim(), numero = String(d.numero ?? "").trim();
  if (d.lisa || (!nombre && !numero)) return;
  const pon = (texto, y, tam, ancho, extra) => {
    if (!texto) return;
    const t = document.createElementNS(NS, "text");
    t.setAttribute("x", 200); t.setAttribute("y", y); t.setAttribute("font-size", tam);
    for (const k in extra) t.setAttribute(k, extra[k]);
    t.textContent = texto; svg.append(t);
    const w = t.getComputedTextLength?.() || 0;
    if (w > ancho) { t.setAttribute("textLength", ancho); t.setAttribute("lengthAdjust", "spacingAndGlyphs"); }
  };
  pon(nombre.toLocaleUpperCase("es"), 146, 21, 128, { "letter-spacing": 1.5 });
  pon(numero, 262, 128, 142, { "letter-spacing": -5 });
}
/* Fotos de una camiseta. Acepta imagenes: [...], imagenes: "ruta" o el campo anterior imagen: "ruta" */
const rutas = c => [].concat(c.imagenes || c.imagen || []).filter(Boolean);
const vista = ruta => { const v = ruta.split("/").pop().replace(/\.\w+$/, "").split("-").pop(); return /^\d*$/.test(v) ? "Foto" : v[0].toUpperCase() + v.slice(1); };
/* Prueba una sola vez si cada archivo existe: devuelve la ruta, o null si falta */
const probadas = new Map();
function probar(ruta) {
  if (!probadas.has(ruta)) probadas.set(ruta, new Promise(ok => { const i = new Image(); i.onload = () => ok(ruta); i.onerror = () => ok(null); i.src = ruta; }));
  return probadas.get(ruta);
}
const fotosDe = async c => (await Promise.all(rutas(c).map(probar))).filter(Boolean);
const portadaDe = async c => { for (const r of rutas(c)) if (await probar(r)) return r; return null; };

/* Camiseta oscura con dorsal: respaldo cuando aún no hay fotos */
function respaldo(dorsal) {
  let actual = dorsal;
  const f = nodo("span", "foto"), img = nodo("img"), svg = document.createElementNS(NS, "svg");
  img.alt = ""; img.loading = "lazy"; img.decoding = "async"; img.width = 960; img.height = 1200;
  img.onerror = () => img.remove(); img.src = "assets/img/camiseta-base.webp";
  svg.setAttribute("viewBox", "0 0 400 500"); svg.setAttribute("preserveAspectRatio", "xMidYMid slice"); svg.setAttribute("class", "dorsal"); svg.setAttribute("aria-hidden", "true");
  f.append(img, svg);
  requestAnimationFrame(() => pintaDorsal(svg, actual));
  f.dorsal = d => { actual = d; if (svg.isConnected) pintaDorsal(svg, d); };
  f.poner = (ruta, alt) => { img.onerror = null; img.src = ruta; img.alt = alt; svg.remove(); };
  return f;
}
const sello = c => nodo("span", "sello" + (c.version === "Player Version" ? " p" : ""), c.version);

function carta(c) {
  const li = nodo("li", "carta"), abre = nodo("button", "abre"), f = respaldo(c.dorsales[0]);
  abre.type = "button"; abre.setAttribute("aria-label", `Ver ${nombreDe(c)}, ${c.version}, talla ${c.talla}`);
  const t = nodo("span", "talla", c.talla); f.append(sello(c), t); abre.append(f);
  /* la portada se busca cuando la tarjeta se acerca a la pantalla */
  f.cargar = () => portadaDe(c).then(ruta => { if (ruta) f.poner(ruta, `Camiseta ${nombreDe(c)}`); return ruta; });
  abre.addEventListener("click", () => abrirModal(c));
  const h = nodo("h3", "", c.equipo), p = nodo("p", "temp"), base = nodo("div", "base"), a = nodo("a", "wa");
  p.append(nodo("b", "", `${c.temporada}, ${c.detalle}`), textoDorsal(c.dorsales[0]));
  a.href = pedido(c, textoDorsal(c.dorsales[0])); a.target = "_blank"; a.rel = "noopener";
  a.setAttribute("aria-label", `Pedir ${nombreDe(c)} por WhatsApp`);
  a.innerHTML = '<svg aria-hidden="true"><use href="#i-wa"/></svg><span>Pedir</span>';
  base.append(nodo("strong", "", `$${TIENDA.precio} USD`), a);
  li.append(abre, h, p, base); li.setAttribute("data-ver", ""); li.cargar = f.cargar; return li;
}
const cartas = CATALOGO.map(c => ({ c, el: carta(c) }));
const rejilla = $("#rejilla"); rejilla.append(...cartas.map(x => x.el));
const cerca = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  cerca.unobserve(e.target);
  e.target.cargar().then(ruta => { if (!ruta) $(".aviso-foto").hidden = false; });   /* el aviso solo sale si falta alguna foto */
}), { rootMargin: "700px 0px" });
cartas.forEach(x => cerca.observe(x.el));

const filtro = { talla: "Todas", version: "Todas" };
const pasa = c => (filtro.talla === "Todas" || c.talla === filtro.talla) && (filtro.version === "Todas" || c.version === filtro.version);
let espera = 0;
function filtrar() {
  const n = CATALOGO.filter(pasa).length;
  $(".cuenta").textContent = n === 1 ? "1 camiseta" : `${n} camisetas`;
  $(".vacio").hidden = n > 0;
  $(".vacio p").textContent = `No hay ${filtro.version === "Todas" ? "camisetas" : filtro.version} en talla ${filtro.talla} en esta colección.`;
  clearTimeout(espera);
  cartas.forEach(x => x.el.classList.toggle("sale", !pasa(x.c)));
  espera = setTimeout(() => cartas.forEach(x => {
    const si = pasa(x.c); x.el.hidden = !si;
    if (si) x.el.classList.add("visto");
  }), quieto.matches ? 0 : 220);
}
const ponFiltro = (talla, version) => { filtro.talla = talla; filtro.version = version; marcar("talla", talla); marcar("version", version); filtrar(); };
segmento($("#f-talla"), "talla", [["Todas", "Todas"], ["S", "S"], ["M", "M"], ["L", "L"]], "Todas", v => { filtro.talla = v; filtrar(); });
segmento($("#f-version"), "version", [["Todas", "Todas"], ["Fan Version", "Fan Version"], ["Player Version", "Player Version"]], "Todas", v => { filtro.version = v; filtrar(); });
$(".filtros").addEventListener("submit", e => e.preventDefault());
$(".vacio button").addEventListener("click", () => ponFiltro("Todas", "Todas"));
const irColeccion = () => $(".filtros").scrollIntoView({ behavior: quieto.matches ? "auto" : "smooth", block: "start" });
$$("[data-filtra]").forEach(b => b.addEventListener("click", () => { ponFiltro("Todas", b.dataset.filtra); irColeccion(); }));
filtrar();

/* 4 · MODAL Y GALERÍA --------------------------------------------- */
const modal = $("#modal"), galeria = $(".galeria"), pista = $(".pista"), minis = $(".minis");
let actual = 0, total = 0, abierta = 0;

function marcarFoto(i) {
  actual = i;
  [...minis.children].forEach((b, n) => b.setAttribute("aria-current", n === i));
  minis.children[i]?.scrollIntoView({ block: "nearest", inline: "nearest" });
  $(".flecha.ant").disabled = i === 0; $(".flecha.sig").disabled = i === total - 1;
}
function irAFoto(i, suave = true) {
  i = Math.max(0, Math.min(total - 1, i));
  pista.scrollTo({ left: i * pista.clientWidth, behavior: suave && !quieto.matches ? "smooth" : "instant" });
  marcarFoto(i);
}
/* Con 0 o 1 foto se ocultan flechas y miniaturas */
function montarGaleria(vistas, miniaturas) {
  total = vistas.length;
  galeria.classList.toggle("una", total < 2);
  pista.replaceChildren(...vistas); minis.replaceChildren(...miniaturas);
  pista.scrollLeft = 0; marcarFoto(0);
}
function vistaFoto(ruta, c, i, n) {
  const v = nodo("div", "vista"), img = nodo("img");
  v.style.setProperty("--foto", `url("${new URL(ruta, document.baseURI).href}")`);
  img.src = ruta; img.alt = `${nombreDe(c)}, ${vista(ruta).toLowerCase()}`; img.draggable = false;
  v.setAttribute("role", "group"); v.setAttribute("aria-label", `Foto ${i + 1} de ${n}`);
  v.append(img); return v;
}
function mini(ruta, i) {
  const b = nodo("button"), img = nodo("img");
  b.type = "button"; b.setAttribute("aria-label", vista(ruta)); b.title = vista(ruta); img.src = ruta; img.alt = "";
  b.append(img); b.addEventListener("click", () => irAFoto(i)); return b;
}
$(".flecha.ant").addEventListener("click", () => irAFoto(actual - 1));
$(".flecha.sig").addEventListener("click", () => irAFoto(actual + 1));
/* El deslizamiento con el dedo es nativo; aquí solo se marca en qué foto quedó */
let quietud = 0;
pista.addEventListener("scroll", () => { clearTimeout(quietud); quietud = setTimeout(() => { const i = Math.round(pista.scrollLeft / Math.max(1, pista.clientWidth)); if (i !== actual && total > 1) marcarFoto(i); }, 70); }, { passive: true });
addEventListener("resize", () => { if (modal.open && total > 1) irAFoto(actual, false); });
modal.addEventListener("keydown", e => {
  if (total < 2 || e.target.matches("input")) return;
  if (e.key === "ArrowRight") { e.preventDefault(); irAFoto(actual + 1); }
  if (e.key === "ArrowLeft") { e.preventDefault(); irAFoto(actual - 1); }
});

function abrirModal(c) {
  let d = c.dorsales[0];
  const f = respaldo(d), yo = ++abierta;
  montarGaleria([f], []);
  fotosDe(c).then(fotos => { if (yo === abierta && fotos.length) montarGaleria(fotos.map((r, i) => vistaFoto(r, c, i, fotos.length)), fotos.length > 1 ? fotos.map(mini) : []); });
  const s = $(".m-tx .sello"); s.className = sello(c).className; s.textContent = c.version;
  $("#m-nombre").textContent = `${c.equipo} ${c.temporada}`; $(".m-det").textContent = c.detalle;
  $(".m-talla").textContent = c.talla; $(".m-nota").textContent = c.nota || "";
  $(".m-calce").textContent = c.version === "Player Version"
    ? "Corte ajustado. Si prefieres un calce normal, te conviene una talla más que la de siempre."
    : "Corte regular, fiel a tu talla de siempre.";
  const libre = $(".m-libre"), nom = $("#l-nombre"), num = $("#l-num"); nom.value = num.value = "";
  const refresca = () => {
    let texto = textoDorsal(d), impreso = d;
    if (d.libre) {
      const a = nom.value.trim(), b = num.value.replace(/\D/g, "");
      if (num.value !== b) num.value = b;
      impreso = { nombre: a, numero: b };
      if (a || b) texto = [a, b && "#" + b].filter(Boolean).join(" ");
    }
    libre.hidden = !d.libre; f.dorsal(impreso); $(".m-tx .wa").href = pedido(c, texto);
  };
  nom.oninput = num.oninput = refresca;
  segmento($(".m-dorsal .seg"), "dorsal", c.dorsales.map((x, i) => [String(i), x.lisa ? "Lisa, sin dorsal" : x.libre ? "A elección" : textoDorsal(x)]), "0", i => { d = c.dorsales[+i]; refresca(); });
  refresca(); modal.showModal(); $(".m-in").scrollTop = 0;
}
$(".cierra").addEventListener("click", () => modal.close());
modal.addEventListener("click", e => { if (e.target === modal) modal.close(); });

/* 5 · TALLAS ------------------------------------------------------ */
const orden = ["S", "M", "L"], eleccion = { talla: "M", calce: "normal" };
function calcular() {
  const i = orden.indexOf(eleccion.talla), player = eleccion.calce === "ajustada" ? orden[i] : orden[i + 1];
  const pinta = (id, version, talla) => {
    const st = $("#r-" + id), b = $("#b-" + id), txt = talla || "XL";
    if (st.textContent !== txt) { st.textContent = txt; st.classList.remove("cambia"); void st.offsetWidth; st.classList.add("cambia"); }
    const n = CATALOGO.filter(c => c.version === version && c.talla === talla).length;
    b.disabled = !n;
    b.textContent = !talla ? "No disponible en esta colección" : !n ? "Sin modelos en esta talla" : n === 1 ? "Ver 1 modelo" : `Ver ${n} modelos`;
    b.onclick = () => { ponFiltro(talla, version); irColeccion(); };
  };
  pinta("fan", "Fan Version", orden[i]); pinta("player", "Player Version", player);
}
segmento($("#t-talla"), "tu-talla", orden.map(t => [t, t]), "M", v => { eleccion.talla = v; calcular(); });
segmento($("#t-calce"), "calce", [["normal", "Normal"], ["ajustada", "Ajustada"]], "normal", v => { eleccion.calce = v; calcular(); });
calcular();

/* 6 · HERO CON SCROLL ---------------------------------------------
   El scroll mueve el tiempo del video. El valor mostrado persigue al scroll
   con suavizado, y nunca se pide un salto nuevo mientras el anterior no termina. */
const hero = $(".hero"), video = $(".hero-video"), anillo = $(".carga"), velo = $(".velo");
const frases = $$(".frase").map(el => ({ el, a: +el.dataset.de, b: +el.dataset.a, op: -1, y: 0 }));
const vertical = matchMedia("(orientation: portrait)");
let meta = 0, visto = 0, raf = 0, antes = 0, ocupado = false, pendiente = null, cargado = "", turno = 0;
const suave = (x, a, b) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
/* Ritmo: [avance del scroll, parte del video]. Se detiene en el escudo, en la espalda y en la basta para poder leer. */
const RITMO = [[0, 0], [.14, .03], [.27, .24], [.3, .266], [.4, .45], [.42, .53], [.51, .665], [.67, .756], [.85, .99], [1, 1]];
const parte = p => { for (let i = 1; i < RITMO.length; i++) { const [a, x] = RITMO[i - 1], [b, y] = RITMO[i]; if (p <= b) return x + (y - x) * (p - a) / (b - a); } return 1; };
const buscar = () => saltar(parte(visto) * (video.duration - .05));
const avance = () => { const r = hero.getBoundingClientRect(); return Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight))); };

function saltar(t) {
  if (!(video.duration > 0)) return;
  if (ocupado) { pendiente = t; return; }
  if (Math.abs(video.currentTime - t) < .012) return;
  ocupado = true; video.currentTime = t;
}
video.addEventListener("seeked", () => { ocupado = false; if (pendiente !== null) { const t = pendiente; pendiente = null; saltar(t); } });
video.addEventListener("error", () => { hero.classList.add("sin-video"); ocupado = false; pendiente = null; video.classList.remove("lista"); anillo.classList.add("fuera"); });

function textos(p) {
  for (const f of frases) {
    const r = Math.min(.05, (f.b - f.a) / 3);
    const entra = f.a === 0 ? 1 : suave(p, f.a, f.a + r), sale = f.b === 1 ? 0 : suave(p, f.b - r, f.b);
    const op = Math.round(entra * (1 - sale) * 200) / 200, y = Math.round(((1 - entra) * 70 - sale * 70 - (p - f.a) * 60 * (f.b < 1)) * 10) / 10;
    if (op === f.op && y === f.y) continue;
    if (f === frases[0] && op !== f.op) velo.style.setProperty("--izq", op);   /* el lado izquierdo solo se oscurece con la primera frase */
    f.op = op; f.y = y; f.el.style.opacity = op; f.el.style.visibility = op > .01 ? "visible" : "hidden"; f.el.style.transform = `translate3d(0,${y}px,0)`;
  }
}
function cuadro(ahora) {
  const dt = Math.min(100, ahora - (antes || ahora - 16)); antes = ahora;
  visto += (meta - visto) * (1 - Math.pow(.85, dt / 16.667));
  if (Math.abs(meta - visto) < .0004) { visto = meta; raf = 0; antes = 0; } else raf = requestAnimationFrame(cuadro);
  buscar(); textos(visto);
}
const alScroll = () => { if (quieto.matches) return; const p = avance(); if (p === meta && !raf) return; meta = p; if (!raf) raf = requestAnimationFrame(cuadro); };

async function cargarVideo() {
  if (quieto.matches) return;
  const ruta = vertical.matches ? "assets/video/hero-scrub-movil.mp4" : "assets/video/hero-scrub.mp4";
  if (ruta === cargado) return;
  cargado = ruta; const yo = ++turno;
  video.classList.remove("lista"); anillo.classList.remove("fuera"); anillo.style.setProperty("--c", 126);
  let fuente = ruta;
  try {                                         /* completo en memoria: así el salto funciona en cualquier hosting */
    const res = await fetch(ruta); if (!res.ok) throw 0;
    const total = +res.headers.get("Content-Length") || 9e6, lector = res.body.getReader(), partes = []; let van = 0;
    for (;;) { const { done, value } = await lector.read(); if (done) break; partes.push(value); van += value.length; anillo.style.setProperty("--c", Math.round(126 * (1 - Math.min(1, van / total)))); }
    fuente = URL.createObjectURL(new Blob(partes, { type: "video/mp4" }));
  } catch { /* abierto con doble clic: se usa el archivo directo */ }
  if (yo !== turno) return;
  ocupado = false; pendiente = null; video.src = fuente; video.preload = "auto"; video.load();
  video.addEventListener("loadeddata", async () => {
    try { await video.play(); video.pause(); } catch {}   /* iOS no pinta cuadros hasta un primer play */
    if (yo !== turno) return;
    meta = visto = avance(); buscar(); textos(visto);
    video.classList.add("lista"); anillo.classList.add("fuera");
  }, { once: true });
}
addEventListener("scroll", alScroll, { passive: true }); addEventListener("resize", alScroll);
vertical.addEventListener("change", cargarVideo);
quieto.addEventListener("change", () => { frases.forEach(f => { f.op = -1; f.el.removeAttribute("style"); }); if (!quieto.matches) { cargarVideo(); meta = -1; alScroll(); } });
if (!quieto.matches) textos(visto = meta = avance());
cargarVideo();

/* 7 · ENTRADAS Y MENÚ --------------------------------------------- */
const ojo = new IntersectionObserver(es => {
  const entran = es.filter(e => e.isIntersecting);
  entran.forEach((e, i) => {
    const el = e.target; el.style.setProperty("--d", Math.min(i, 5) * .08 + "s"); el.classList.add("visto"); ojo.unobserve(el);
    setTimeout(() => el.style.removeProperty("--d"), 1700);
  });
}, { threshold: .12, rootMargin: "0px 0px -6% 0px" });
$$("[data-ver]").forEach(el => ojo.observe(el));

/* Deslizamiento sutil de las fotos macro */
const macros = $$(".ver figure"); let macroRaf = 0;
const mueveMacros = () => { macroRaf = 0; if (quieto.matches) return; macros.forEach(f => { const r = f.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) f.firstElementChild.style.setProperty("--px", (((r.top + r.height / 2) / innerHeight - .5) * -8).toFixed(2)); }); };
addEventListener("scroll", () => { macroRaf ||= requestAnimationFrame(mueveMacros); }, { passive: true });

const boton = $(".abre-menu"), menu = $("#menu");
const menuA = si => { boton.setAttribute("aria-expanded", si); menu.classList.toggle("abierto", si); };
boton.addEventListener("click", () => menuA(!menu.classList.contains("abierto")));
menu.addEventListener("click", () => menuA(false));
addEventListener("keydown", e => { if (e.key === "Escape") menuA(false); });
document.addEventListener("click", e => { if (!e.target.closest(".barra")) menuA(false); });
}
