/* Auditoría de bolsillo — lógica de la app (sin dependencias, funciona abriendo index.html). */
(function () {
  "use strict";

  const M = window.MARCO;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const VACIAS = new Set(["de", "la", "el", "los", "las", "en", "y", "o", "a", "un", "una", "del", "al", "por", "para",
    "con", "que", "se", "su", "sus", "es", "lo", "como", "mas", "sin", "sobre", "auditar", "proceso", "procesos"]);

  /* ---------- utilidades ---------- */
  const norm = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").trim();
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norma = (id) => M.normas.find((n) => n.id === id);
  const capitulo = (id) => M.capitulos.find((c) => c.id === id);
  const proceso = (id) => M.procesos.find((p) => p.id === id);
  const clave = (e) => e.norma + "-" + e.numeral;
  const porClave = (k) => M.entradas.find((e) => clave(e) === k);
  const ordenNumeral = (a, b) => {
    if (a.norma !== b.norma) return a.norma.localeCompare(b.norma);
    const x = a.numeral.split(".").map(Number), y = b.numeral.split(".").map(Number);
    for (let i = 0; i < Math.max(x.length, y.length); i++) {
      const d = (x[i] ?? -1) - (y[i] ?? -1);
      if (d) return d;
    }
    return 0;
  };
  M.entradas.sort(ordenNumeral);

  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("ver");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => t.classList.remove("ver"), 1800);
  }

  async function copiar(texto) {
    try {
      await navigator.clipboard.writeText(texto);
    } catch (_) {
      const a = document.createElement("textarea");
      a.value = texto; document.body.appendChild(a); a.select();
      document.execCommand("copy"); a.remove();
    }
    toast("Ficha copiada al portapapeles");
  }

  /* ---------- índice de búsqueda ---------- */
  const SIN = {};
  Object.entries(M.sinonimos || {}).forEach(([k, v]) => { SIN[norm(k)] = v.map(norm); });

  const INDICE = M.entradas.map((e) => ({
    e,
    claves: e.claves.map(norm),
    titulo: norm(e.titulo),
    procesos: norm(e.procesos.map((p) => proceso(p)?.nombre || p).join(" ")),
    principal: norm(e.objetivo + " " + e.riesgo),
    resto: norm(e.evidencias.join(" ") + " " + e.prueba)
  }));

  const raiz = (t) => (t.length > 4 ? t.replace(/(es|s)$/, "") : t);
  function contiene(texto, termino) {
    if (!termino) return false;
    if (termino.includes(" ")) return texto.includes(termino);
    const r = raiz(termino).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp("(^|[^a-z0-9])" + r).test(texto);
  }

  function terminos(q) {
    const nq = norm(q).replace(/[()]/g, " ").replace(/\s+/g, " ").trim();
    const base = nq.split(/[^a-z0-9.]+/).filter((t) => t.length > 1 && !VACIAS.has(t));
    const lista = [];
    if (nq.includes(" ") && base.length > 1) lista.push({ t: nq, w: 1.5, orig: true });
    base.forEach((t) => lista.push({ t, w: 1, orig: true }));
    [nq, ...base].forEach((t) => (SIN[t] || SIN[raiz(t)] || []).forEach((s) => {
      if (!lista.some((x) => x.t === s)) lista.push({ t: s, w: 0.5, orig: false });
    }));
    return lista;
  }

  function puntuar(item, lista) {
    let p = 0;
    for (const { t, w } of lista) {
      let s = 0;
      if (item.claves.some((c) => c === t || contiene(c, t))) s += 4;
      if (contiene(item.titulo, t)) s += 3;
      if (contiene(item.procesos, t)) s += 2;
      if (contiene(item.principal, t)) s += 1;
      if (contiene(item.resto, t)) s += 0.5;
      p += s * w;
    }
    return p;
  }

  /* ---------- estado ---------- */
  const estado = { q: "", proceso: "", norma: "", capitulo: "" };

  /* ---------- búsqueda y resultados ---------- */
  function buscar() {
    const q = estado.q.trim();
    let lista;
    const esNumeral = /^\d+(\.\d+)*\.?$/.test(q);

    if (esNumeral) {
      const n = q.replace(/\.$/, "");
      lista = INDICE.filter((i) => i.e.numeral === n || i.e.numeral.startsWith(n + ".")).map((i) => ({ ...i, p: 10 }));
    } else if (q) {
      const ts = terminos(q);
      lista = INDICE.map((i) => ({ ...i, p: puntuar(i, ts) })).filter((i) => i.p > 0)
        .sort((a, b) => b.p - a.p || ordenNumeral(a.e, b.e));
      // se descartan coincidencias marginales (p. ej. «continuidad» aparece en casi todas las fichas)
      const corte = (lista[0]?.p || 0) * 0.3;
      lista = lista.filter((i) => i.p >= corte);
    } else {
      lista = INDICE.map((i) => ({ ...i, p: 0 }));
    }
    if (estado.proceso) lista = lista.filter((i) => i.e.procesos.includes(estado.proceso));
    if (estado.norma) lista = lista.filter((i) => i.e.norma === estado.norma);
    if (estado.capitulo) lista = lista.filter((i) => i.e.capitulo === estado.capitulo);
    $$(".nube__clave").forEach((b) => b.classList.toggle("activa", norm(b.dataset.clave) === norm(q)));
    pintarResultados(lista, q, esNumeral);
  }

  function resaltar(texto, q) {
    const html = esc(texto);
    if (!q || /^\d/.test(q)) return html;
    const palabras = terminos(q).filter((x) => x.orig && !x.t.includes(" ")).map((x) => raiz(x.t));
    if (!palabras.length) return html;
    const tol = (w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
      .replace(/a/g, "[aá]").replace(/e/g, "[eé]").replace(/i/g, "[ií]").replace(/o/g, "[oó]").replace(/u/g, "[uúü]").replace(/n/g, "[nñ]");
    const re = new RegExp("(^|[^\\wáéíóúñü])((?:" + palabras.map(tol).join("|") + ")[a-záéíóúñü]*)", "gi");
    return html.replace(re, "$1<mark>$2</mark>");
  }

  function nivel(p, max) {
    const r = p / max;
    if (r >= 0.6) return '<span class="relevancia relevancia--alta">Muy relevante</span>';
    if (r >= 0.3) return '<span class="relevancia relevancia--media">Relevante</span>';
    return '<span class="relevancia">Relacionado</span>';
  }

  function ficha({ e, p }, q, max, conRelevancia) {
    const n = norma(e.norma);
    return `<article class="tarjeta" id="f-${esc(clave(e))}">
      <div class="tarjeta__lado">
        <div class="tarjeta__numeral"><small>${esc(n.codigo.split(":")[0])}</small>${esc(e.numeral)}</div>
        ${conRelevancia ? nivel(p, max) : ""}
      </div>
      <div class="tarjeta__cuerpo">
        <div class="campo campo--norma"><span class="campo__n">1</span><div><b>Norma / Numeral</b>
          <h3>${esc(n.codigo)} — ${esc(e.numeral)} ${resaltar(e.titulo, q)}</h3></div></div>
        <div class="campo"><span class="campo__n">2</span><div><b>Objetivo de control</b><p>${resaltar(e.objetivo, q)}</p></div></div>
        <div class="campo"><span class="campo__n">3</span><div><b>Evidencia esperada en auditoría</b>
          <ul>${e.evidencias.map((x) => `<li>${resaltar(x, q)}</li>`).join("")}</ul></div></div>
        <div class="campo"><span class="campo__n">4</span><div><b>Prueba / técnica recomendada</b><p>${resaltar(e.prueba, q)}</p></div></div>
        <div class="campo campo--riesgo"><span class="campo__n">5</span><div><b>Riesgo asociado</b><p>${resaltar(e.riesgo, q)}</p></div></div>
        <div class="tarjeta__pie">
          <div class="etiquetas">${e.procesos.map((id) => `<span class="etiqueta">${proceso(id).icono} ${esc(proceso(id).nombre)}</span>`).join("")}</div>
          <button class="boton boton--fantasma" data-copiar="${esc(clave(e))}">Copiar ficha</button>
        </div>
      </div>
    </article>`;
  }

  function pintarResultados(lista, q, esNumeral) {
    const caja = $("#resultados");
    const resumen = $("#resumenResultados");
    const filtros = [estado.proceso && "proceso «" + proceso(estado.proceso).nombre + "»",
      estado.norma && norma(estado.norma).codigo,
      estado.capitulo && "capítulo " + capitulo(estado.capitulo).num].filter(Boolean).join(" · ");

    if (!lista.length) {
      resumen.innerHTML = "";
      caja.innerHTML = `<div class="vacio"><b>No encontré fichas para «${esc(q)}»${filtros ? " con " + esc(filtros) : ""}.</b><br>
        Prueba con una palabra del índice (por ejemplo <i>respaldos</i>, <i>proveedores</i>, <i>BIA</i>) o quita los filtros.</div>`;
      return;
    }
    const max = Math.max(...lista.map((i) => i.p)) || 1;
    resumen.innerHTML = q
      ? `<b>${lista.length}</b> ${lista.length === 1 ? "ficha" : "fichas"} para «<b>${esc(q)}</b>»${filtros ? " · " + esc(filtros) : ""}${esNumeral ? "" : " · ordenadas por relevancia"}`
      : `Mostrando las <b>${lista.length}</b> fichas${filtros ? " · " + esc(filtros) : ""}. Escribe arriba o elige una palabra del índice.`;
    caja.innerHTML = lista.map((i) => ficha(i, q, max, q && !esNumeral)).join("");
  }

  const textoFicha = (e) => [
    `${norma(e.norma).codigo} — ${e.numeral} ${e.titulo}`,
    `Objetivo de control: ${e.objetivo}`,
    `Evidencia esperada: ${e.evidencias.join("; ")}`,
    `Prueba / técnica: ${e.prueba}`,
    `Riesgo asociado: ${e.riesgo}`
  ].join("\n");

  /* ---------- vistas ---------- */
  function mostrarVista(v) {
    $$(".pestana").forEach((b) => { const on = b.dataset.vista === v; b.classList.toggle("activa", on); b.setAttribute("aria-selected", on); });
    $$(".vista").forEach((s) => s.classList.toggle("activa", s.id === "vista-" + v));
    window.scrollTo({ top: 0 });
  }

  function pintarNorma() {
    $("#normaCodigo").textContent = M.normas.map((n) => n.codigo).join(" · ");
    $("#normaNombre").textContent = M.corto;
    $("#normaDescripcion").textContent = M.descripcion;
    $("#normaAviso").textContent = M.aviso;
    $("#indiceNorma").innerHTML = M.normas.map((n) => `
      <h2 class="titulo-vista titulo-norma">${esc(n.codigo)} <span>${esc(n.titulo)}</span></h2>
      <div class="indice">${M.capitulos.filter((c) => c.norma === n.id).map((c) => {
        const items = M.entradas.filter((e) => e.capitulo === c.id);
        return `<div class="indice__cap"><h3><span>${esc(c.num)}</span>${esc(c.titulo)}</h3><ul>
          ${items.map((e) => `<li><button data-ir="${esc(clave(e))}"><b>${esc(e.numeral)}</b>${esc(e.titulo)}</button></li>`).join("")}
        </ul></div>`;
      }).join("")}</div>`).join("");
  }

  function pintarGlosario() {
    $("#glosario").innerHTML = M.glosario.map((g) => `<div><dt>${esc(g.termino)}</dt><dd>${esc(g.definicion)}</dd></div>`).join("");
  }

  function pintarNube() {
    $("#totalClaves").textContent = "(" + M.palabrasClave.length + ")";
    $("#nube").innerHTML = M.palabrasClave.map((k) => `<button class="nube__clave" data-clave="${esc(k)}">${esc(k)}</button>`).join("");
  }

  function pintarCapitulos() {
    const caps = M.capitulos.filter((c) => !estado.norma || c.norma === estado.norma);
    $("#selCapitulo").innerHTML = '<option value="">Todos</option>' + M.normas
      .filter((n) => !estado.norma || n.id === estado.norma)
      .map((n) => `<optgroup label="${esc(n.codigo)}">${caps.filter((c) => c.norma === n.id)
        .map((c) => `<option value="${c.id}">${esc(c.num)} · ${esc(c.titulo)}</option>`).join("")}</optgroup>`).join("");
    $("#selCapitulo").value = estado.capitulo;
  }

  /* ---------- eventos ---------- */
  function fijarConsulta(q, { foco = false } = {}) {
    estado.q = q;
    $("#q").value = q;
    $("#limpiar").hidden = !q;
    history.replaceState(null, "", q ? "#q=" + encodeURIComponent(q) : location.pathname + location.search);
    buscar();
    if (foco) $("#q").focus();
  }

  function limpiarFiltros() {
    estado.proceso = ""; estado.norma = ""; estado.capitulo = "";
    $$(".chip").forEach((c) => c.classList.remove("activo"));
    $("#selNorma").value = "";
    pintarCapitulos();
  }

  function iniciar() {
    $("#marcoCodigo").textContent = M.normas.map((n) => n.codigo).join(" · ");
    $("#pieAviso").textContent = M.aviso;
    $("#chipsProcesos").innerHTML = M.procesos.map((p) => `<button class="chip" data-proceso="${p.id}">${p.icono} ${esc(p.nombre)}</button>`).join("");
    $("#selNorma").innerHTML = '<option value="">Ambas normas</option>' + M.normas.map((n) => `<option value="${n.id}">${esc(n.codigo)}</option>`).join("");
    pintarCapitulos();
    pintarNube();
    pintarNorma();
    pintarGlosario();

    let espera;
    $("#q").addEventListener("input", (ev) => { clearTimeout(espera); espera = setTimeout(() => fijarConsulta(ev.target.value), 120); });
    $("#formBuscar").addEventListener("submit", (ev) => { ev.preventDefault(); fijarConsulta($("#q").value); });
    $("#limpiar").addEventListener("click", () => fijarConsulta("", { foco: true }));
    $("#selNorma").addEventListener("change", (ev) => { estado.norma = ev.target.value; estado.capitulo = ""; pintarCapitulos(); buscar(); });
    $("#selCapitulo").addEventListener("change", (ev) => { estado.capitulo = ev.target.value; buscar(); });

    document.addEventListener("click", (ev) => {
      const b = ev.target.closest("button");
      if (!b) return;
      if (b.dataset.vista) return mostrarVista(b.dataset.vista);
      if (b.dataset.clave) {
        fijarConsulta(b.dataset.clave);
        return $("#resumenResultados").scrollIntoView({ behavior: "smooth", block: "start" });
      }
      if (b.dataset.proceso !== undefined) {
        estado.proceso = estado.proceso === b.dataset.proceso ? "" : b.dataset.proceso;
        $$(".chip").forEach((c) => c.classList.toggle("activo", c.dataset.proceso === estado.proceso));
        return buscar();
      }
      if (b.dataset.copiar) return copiar(textoFicha(porClave(b.dataset.copiar)));
      if (b.dataset.ir) {
        const e = porClave(b.dataset.ir);
        limpiarFiltros();
        estado.norma = e.norma; $("#selNorma").value = e.norma; pintarCapitulos();
        mostrarVista("buscar");
        return fijarConsulta(e.numeral);
      }
    });

    const desdeHash = () => decodeURIComponent((location.hash.match(/q=([^&]*)/) || [])[1] || "");
    window.addEventListener("hashchange", () => { const q = desdeHash(); if (q !== estado.q) { mostrarVista("buscar"); fijarConsulta(q); } });
    fijarConsulta(desdeHash());
  }

  iniciar();
})();
