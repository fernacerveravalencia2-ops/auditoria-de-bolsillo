/* Auditoría de bolsillo — lógica de la app (sin dependencias, funciona abriendo index.html). */
(function () {
  "use strict";

  const M = window.MARCO;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const CLAVE_ALMACEN = "auditoria-bolsillo:informe:v1";

  const ESTADOS = [
    { v: "pendiente", t: "Pendiente" },
    { v: "cumple", t: "Cumple" },
    { v: "parcial", t: "Parcial" },
    { v: "nocumple", t: "No cumple" },
    { v: "noaplica", t: "No aplica" }
  ];
  const VACIAS = new Set(["de", "la", "el", "los", "las", "en", "y", "o", "a", "un", "una", "del", "al", "por", "para",
    "con", "que", "se", "su", "sus", "es", "lo", "como", "mas", "sin", "sobre", "auditar", "auditoria", "proceso", "procesos"]);
  const SUGERENCIAS = ["inventario", "respaldos", "proveedor", "nómina", "ransomware", "simulacro", "RTO", "comité de crisis", "pagos"];

  /* ---------- utilidades ---------- */
  const norm = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").trim();
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const capitulo = (id) => M.capitulos.find((c) => c.id === id);
  const proceso = (id) => M.procesos.find((p) => p.id === id);
  const porNumeral = (n) => M.entradas.find((e) => e.numeral === n);
  const ordenNumeral = (a, b) => {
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
    toast("Copiado al portapapeles");
  }

  /* ---------- índice de búsqueda ---------- */
  const SIN = {};
  Object.entries(M.sinonimos || {}).forEach(([k, v]) => { SIN[norm(k)] = v.map(norm); });

  const INDICE = M.entradas.map((e) => ({
    e,
    claves: e.claves.map(norm),
    titulo: norm(e.titulo),
    procesos: norm(e.procesos.map((p) => proceso(p)?.nombre || p).join(" ")),
    aplica: norm(e.aplica),
    resto: norm(e.evidencias.join(" ") + " " + e.preguntas.join(" "))
  }));

  const raiz = (t) => (t.length > 4 ? t.replace(/(es|s)$/, "") : t);
  function contiene(texto, termino) {
    if (!termino) return false;
    if (termino.includes(" ")) return texto.includes(termino);
    const r = raiz(termino);
    return new RegExp("(^|[^a-z0-9])" + r.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).test(texto);
  }

  function terminos(q) {
    const nq = norm(q);
    const base = nq.split(/[^a-z0-9.ñ]+/).filter((t) => t.length > 1 && !VACIAS.has(t));
    const lista = [];
    if (nq.includes(" ") && base.length > 1) lista.push({ t: nq, w: 1.5, orig: true }); // frase completa
    base.forEach((t) => lista.push({ t, w: 1, orig: true }));
    // sinónimos de cada palabra y de la frase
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
      if (contiene(item.aplica, t)) s += 1;
      if (contiene(item.resto, t)) s += 0.5;
      p += s * w;
    }
    return p;
  }

  /* ---------- estado ---------- */
  const estado = { q: "", proceso: "", capitulo: "" };
  let informe = cargarInforme();

  function cargarInforme() {
    try {
      const d = JSON.parse(localStorage.getItem(CLAVE_ALMACEN));
      if (d && Array.isArray(d.items)) return d;
    } catch (_) { /* almacenamiento no disponible */ }
    return { datos: {}, items: [] };
  }
  function guardarInforme() {
    try { localStorage.setItem(CLAVE_ALMACEN, JSON.stringify(informe)); } catch (_) { }
    $("#contadorInforme").textContent = informe.items.length;
  }
  const enInforme = (n) => informe.items.some((i) => i.numeral === n);

  /* ---------- búsqueda y resultados ---------- */
  function buscar() {
    const q = estado.q.trim();
    let lista = [];
    const esNumeral = /^\d+(\.\d+)*\.?$/.test(q);

    if (esNumeral) {
      const n = q.replace(/\.$/, "");
      lista = INDICE.filter((i) => i.e.numeral === n || i.e.numeral.startsWith(n + ".")).map((i) => ({ ...i, p: 10 }));
    } else if (q) {
      const ts = terminos(q);
      lista = INDICE.map((i) => ({ ...i, p: puntuar(i, ts) })).filter((i) => i.p > 0)
        .sort((a, b) => b.p - a.p || ordenNumeral(a.e, b.e));
    } else {
      lista = INDICE.map((i) => ({ ...i, p: 0 }));
    }
    if (estado.proceso) lista = lista.filter((i) => i.e.procesos.includes(estado.proceso));
    if (estado.capitulo) lista = lista.filter((i) => i.e.capitulo === estado.capitulo);
    pintarResultados(lista, q, esNumeral);
  }

  function resaltar(texto, q) {
    let html = esc(texto);
    if (!q || /^\d/.test(q)) return html;
    const palabras = terminos(q).filter((x) => x.orig && !x.t.includes(" ")).map((x) => raiz(x.t));
    if (!palabras.length) return html;
    // compara sin tildes: se construye un patrón tolerante a vocales acentuadas
    const tol = (w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
      .replace(/a/g, "[aá]").replace(/e/g, "[eé]").replace(/i/g, "[ií]").replace(/o/g, "[oó]").replace(/u/g, "[uúü]").replace(/n/g, "[nñ]");
    const re = new RegExp("(" + palabras.map(tol).join("|") + ")([a-záéíóúñü]*)", "gi");
    return html.replace(re, "<mark>$1$2</mark>");
  }

  function nivel(p, max) {
    if (!max) return "";
    const r = p / max;
    if (r >= 0.6) return '<span class="etiqueta" style="background:#0f3b5f;color:#fff">Muy relevante</span>';
    if (r >= 0.3) return '<span class="etiqueta" style="background:#e3ecf5;color:#16507f">Relevante</span>';
    return '<span class="etiqueta" style="background:#eef2f5;color:#44586a">Relacionado</span>';
  }

  function pintarResultados(lista, q, esNumeral) {
    const caja = $("#resultados");
    const resumen = $("#resumenResultados");
    const filtros = [estado.proceso && "proceso «" + proceso(estado.proceso).nombre + "»",
      estado.capitulo && "capítulo " + estado.capitulo].filter(Boolean).join(" y ");

    if (!lista.length) {
      resumen.innerHTML = "";
      caja.innerHTML = `<div class="vacio"><b>No encontré apartados para «${esc(q)}»${filtros ? " con " + esc(filtros) : ""}.</b><br>
        Prueba con otra palabra (por ejemplo <i>respaldo</i>, <i>proveedor</i>, <i>BIA</i>) o quita los filtros.</div>`;
      return;
    }
    const max = Math.max(...lista.map((i) => i.p));
    resumen.innerHTML = q
      ? `<b>${lista.length}</b> ${lista.length === 1 ? "apartado" : "apartados"} de la ${esc(M.codigo)} para «<b>${esc(q)}</b>»${filtros ? " · " + esc(filtros) : ""}${esNumeral ? "" : " · ordenados por relevancia"}`
      : `Mostrando <b>${lista.length}</b> apartados${filtros ? " · " + esc(filtros) : " de la " + esc(M.codigo)}. Escribe arriba para filtrar por palabra clave.`;

    caja.innerHTML = lista.map(({ e, p }) => {
      const cap = capitulo(e.capitulo);
      const agregado = enInforme(e.numeral);
      return `<article class="tarjeta" id="n-${e.numeral}">
        <div class="tarjeta__numeral"><small>Numeral</small>${esc(e.numeral)}</div>
        <div class="tarjeta__cap">Cap. ${esc(cap.id)} · ${esc(cap.titulo)}</div>
        <h3>${resaltar(e.titulo, q)}</h3>
        <p class="tarjeta__aplica"><b>Para qué aplica:</b> ${resaltar(e.aplica, q)}</p>
        <div class="tarjeta__extra">
          <details>
            <summary>Qué pedir como evidencia y qué preguntar</summary>
            <div class="columnas">
              <div><h4>Evidencia sugerida</h4><ul>${e.evidencias.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
              <div><h4>Preguntas de auditoría</h4><ul>${e.preguntas.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
            </div>
          </details>
          <div class="etiquetas">${q && !esNumeral ? nivel(p, max) : ""}${e.procesos.map((id) => `<span class="etiqueta">${proceso(id).icono} ${esc(proceso(id).nombre)}</span>`).join("")}</div>
          <div class="tarjeta__botones">
            <button class="boton ${agregado ? "boton--ok" : ""}" data-agregar="${e.numeral}">${agregado ? "✓ En mi informe" : "+ Agregar al informe"}</button>
            <button class="boton boton--fantasma" data-copiar="${e.numeral}">Copiar cita</button>
          </div>
        </div>
      </article>`;
    }).join("");
  }

  const cita = (e) => `${M.codigo}, numeral ${e.numeral} «${e.titulo}»: ${e.aplica}`;

  /* ---------- vistas ---------- */
  function mostrarVista(v) {
    $$(".pestana").forEach((b) => { const on = b.dataset.vista === v; b.classList.toggle("activa", on); b.setAttribute("aria-selected", on); });
    $$(".vista").forEach((s) => s.classList.toggle("activa", s.id === "vista-" + v));
    if (v === "informe") pintarInforme();
    window.scrollTo({ top: 0 });
  }

  function pintarNorma() {
    $("#normaCodigo").textContent = M.codigo;
    $("#normaNombre").textContent = M.nombre;
    $("#normaDescripcion").textContent = M.descripcion;
    $("#normaAviso").textContent = M.aviso;
    $("#indiceNorma").innerHTML = M.capitulos.map((c) => {
      const items = M.entradas.filter((e) => e.capitulo === c.id);
      return `<div class="indice__cap"><h3><span>${esc(c.id)}</span>${esc(c.titulo)}</h3><ul>
        ${items.map((e) => `<li><button data-ir="${e.numeral}"><b>${esc(e.numeral)}</b>${esc(e.titulo)}</button></li>`).join("")}
      </ul></div>`;
    }).join("");
  }

  function pintarGlosario() {
    $("#glosario").innerHTML = M.glosario.map((g) => `<div><dt>${esc(g.termino)}</dt><dd>${esc(g.definicion)}</dd></div>`).join("");
  }

  /* ---------- informe ---------- */
  function pintarInforme() {
    ["Entidad", "Proceso", "Auditor", "Fecha"].forEach((k) => { $("#inf" + k).value = informe.datos[k] || ""; });
    const caja = $("#listaInforme");
    const cuenta = { pendiente: 0, cumple: 0, parcial: 0, nocumple: 0, noaplica: 0 };
    informe.items.forEach((i) => { cuenta[i.estado] = (cuenta[i.estado] || 0) + 1; });
    const evaluados = cuenta.cumple + cuenta.parcial + cuenta.nocumple;
    const pct = evaluados ? Math.round(((cuenta.cumple + cuenta.parcial * 0.5) / evaluados) * 100) : null;
    let veredicto = "Sin evaluar";
    if (pct !== null) veredicto = pct >= 85 ? "Conforme" : pct >= 60 ? "Conforme con observaciones" : "No conforme: requiere plan de mejora";

    $("#medidor").innerHTML = informe.items.length ? `
      <div class="medidor__item cumple"><b>${cuenta.cumple}</b><span>Cumple</span></div>
      <div class="medidor__item parcial"><b>${cuenta.parcial}</b><span>Parcial</span></div>
      <div class="medidor__item nocumple"><b>${cuenta.nocumple}</b><span>No cumple</span></div>
      <div class="medidor__item"><b>${cuenta.noaplica}</b><span>No aplica</span></div>
      <div class="medidor__item"><b>${cuenta.pendiente}</b><span>Pendiente</span></div>
      <div class="medidor__resultado">
        <div><b>${pct === null ? "—" : pct + " %"}</b> de cumplimiento · <b>${veredicto}</b></div>
        <div class="barra" aria-hidden="true">
          <i style="width:${evaluados ? (cuenta.cumple / evaluados) * 100 : 0}%;background:var(--menta)"></i>
          <i style="width:${evaluados ? (cuenta.parcial / evaluados) * 100 : 0}%;background:var(--ambar)"></i>
          <i style="width:${evaluados ? (cuenta.nocumple / evaluados) * 100 : 0}%;background:var(--rojo)"></i>
        </div>
      </div>` : "";

    if (!informe.items.length) {
      caja.innerHTML = `<div class="vacio"><b>Tu informe está vacío.</b><br>Busca un proceso en «Buscar» y pulsa <i>+ Agregar al informe</i> en los numerales que vas a usar.</div>`;
      return;
    }
    caja.innerHTML = informe.items.map((i, idx) => {
      const e = porNumeral(i.numeral);
      if (!e) return "";
      return `<div class="item-informe" data-estado="${i.estado}" data-idx="${idx}">
        <div class="item-informe__fila">
          <h3><span>${esc(e.numeral)}</span>${esc(e.titulo)}</h3>
          <div class="estados">${ESTADOS.map((s) => `<button class="estado ${i.estado === s.v ? "sel" : ""}" data-v="${s.v}">${s.t}</button>`).join("")}</div>
        </div>
        <textarea placeholder="Hallazgo, evidencia revisada o recomendación…" data-nota>${esc(i.nota || "")}</textarea>
        <div class="item-informe__pie"><span>${esc(e.aplica.split(". ")[0])}.</span><button class="quitar" data-quitar>Quitar</button></div>
      </div>`;
    }).join("");
  }

  function textoInforme() {
    const d = informe.datos;
    const et = Object.fromEntries(ESTADOS.map((s) => [s.v, s.t]));
    const lineas = [
      "INFORME DE AUDITORÍA — Referencias normativas (" + M.codigo + ")",
      d.Entidad ? "Organización: " + d.Entidad : "",
      d.Proceso ? "Proceso: " + d.Proceso : "",
      d.Auditor ? "Auditor: " + d.Auditor : "",
      d.Fecha ? "Fecha: " + d.Fecha : "",
      ""
    ].filter((x, i) => x || i === 5);
    informe.items.forEach((i) => {
      const e = porNumeral(i.numeral);
      lineas.push(`• Numeral ${e.numeral} — ${e.titulo} [${et[i.estado]}]`);
      lineas.push("  Criterio: " + e.aplica);
      if (i.nota) lineas.push("  Hallazgo: " + i.nota);
      lineas.push("");
    });
    return lineas.join("\n");
  }

  function alternarInforme(numeral) {
    const idx = informe.items.findIndex((i) => i.numeral === numeral);
    if (idx >= 0) { informe.items.splice(idx, 1); toast("Quitado del informe"); }
    else { informe.items.push({ numeral, estado: "pendiente", nota: "" }); toast("Numeral " + numeral + " agregado a tu informe"); }
    informe.items.sort((a, b) => ordenNumeral(a, b));
    guardarInforme();
  }

  /* ---------- eventos ---------- */
  function fijarConsulta(q, { foco = false } = {}) {
    estado.q = q;
    $("#q").value = q;
    $("#limpiar").hidden = !q;
    const h = q ? "#q=" + encodeURIComponent(q) : " ";
    history.replaceState(null, "", h.trim() || location.pathname + location.search);
    buscar();
    if (foco) $("#q").focus();
  }

  function iniciar() {
    document.title = "Auditoría de bolsillo · " + M.codigo;
    $("#marcoCodigo").textContent = M.codigo + " · " + M.corto;
    $("#marcoNombreCorto").textContent = M.codigo;
    $("#pieAviso").textContent = M.aviso;

    $("#chipsProcesos").innerHTML = M.procesos.map((p) => `<button class="chip" data-proceso="${p.id}">${p.icono} ${esc(p.nombre)}</button>`).join("");
    $("#selCapitulo").innerHTML = '<option value="">Todos los capítulos</option>' +
      M.capitulos.map((c) => `<option value="${c.id}">${c.id} · ${esc(c.titulo)}</option>`).join("");
    $("#sugerencias").innerHTML = "Prueba: " + SUGERENCIAS.map((s) => `<button data-sug="${esc(s)}">${esc(s)}</button>`).join("");

    pintarNorma();
    pintarGlosario();
    guardarInforme();

    let espera;
    $("#q").addEventListener("input", (ev) => { clearTimeout(espera); espera = setTimeout(() => fijarConsulta(ev.target.value), 120); });
    $("#formBuscar").addEventListener("submit", (ev) => { ev.preventDefault(); fijarConsulta($("#q").value); });
    $("#limpiar").addEventListener("click", () => fijarConsulta("", { foco: true }));
    $("#selCapitulo").addEventListener("change", (ev) => { estado.capitulo = ev.target.value; buscar(); });

    document.addEventListener("click", (ev) => {
      const b = ev.target.closest("button");
      if (!b) return;
      if (b.dataset.vista) return mostrarVista(b.dataset.vista);
      if (b.dataset.sug) return fijarConsulta(b.dataset.sug);
      if (b.dataset.proceso !== undefined) {
        estado.proceso = estado.proceso === b.dataset.proceso ? "" : b.dataset.proceso;
        $$(".chip").forEach((c) => c.classList.toggle("activo", c.dataset.proceso === estado.proceso));
        return buscar();
      }
      if (b.dataset.agregar) { alternarInforme(b.dataset.agregar); return buscar(); }
      if (b.dataset.copiar) return copiar(cita(porNumeral(b.dataset.copiar)));
      if (b.dataset.ir) {
        estado.proceso = ""; estado.capitulo = "";
        $$(".chip").forEach((c) => c.classList.remove("activo"));
        $("#selCapitulo").value = "";
        mostrarVista("buscar");
        return fijarConsulta(b.dataset.ir);
      }
      const item = b.closest(".item-informe");
      if (item) {
        const i = informe.items[+item.dataset.idx];
        if (b.dataset.v) { i.estado = b.dataset.v; guardarInforme(); return pintarInforme(); }
        if (b.hasAttribute("data-quitar")) { informe.items.splice(+item.dataset.idx, 1); guardarInforme(); return pintarInforme(); }
      }
    });

    $("#listaInforme").addEventListener("input", (ev) => {
      if (!ev.target.matches("[data-nota]")) return;
      informe.items[+ev.target.closest(".item-informe").dataset.idx].nota = ev.target.value;
      guardarInforme();
    });
    ["Entidad", "Proceso", "Auditor", "Fecha"].forEach((k) => $("#inf" + k).addEventListener("input", (ev) => {
      informe.datos[k] = ev.target.value; guardarInforme();
    }));
    $("#btnImprimir").addEventListener("click", () => window.print());
    $("#btnCopiarInforme").addEventListener("click", () => copiar(textoInforme()));
    $("#btnVaciar").addEventListener("click", () => {
      if (!informe.items.length || confirm("¿Vaciar el informe? Se borran los numerales y las notas guardadas.")) {
        informe = { datos: {}, items: [] }; guardarInforme(); pintarInforme();
      }
    });

    const desdeHash = () => decodeURIComponent((location.hash.match(/q=([^&]*)/) || [])[1] || "");
    window.addEventListener("hashchange", () => { const q = desdeHash(); if (q !== estado.q) { mostrarVista("buscar"); fijarConsulta(q); } });
    fijarConsulta(desdeHash());
  }

  iniciar();
})();
