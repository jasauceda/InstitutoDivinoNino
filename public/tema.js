// Instituto Divino Niño · Cargar desde <head>, sin async ni defer.
(() => {
  "use strict";
  const raiz = document.documentElement;
  if (raiz.hasAttribute("data-idn-tema")) return;
  const clave = "idn.tema";

  const nombres = { auto: "Automático", claro: "Claro", oscuro: "Oscuro" };
  let preferencia = "auto";
  let abrir, panel;

  function leer(valor) {
    return valor === "oscuro" || valor === "claro" ? valor : "auto";
  }
  try { preferencia = leer(localStorage.getItem(clave)); } catch { /* Almacenamiento restringido. */ }

  function meta(nombre) {
    let etiqueta = document.head.querySelector('meta[name="' + nombre + '"]:not([media])');
    if (!etiqueta) {
      etiqueta = document.createElement("meta");
      etiqueta.name = nombre;
      document.head.append(etiqueta);
    }
    return etiqueta;
  }
  const esquema = meta("color-scheme");
  // Anunciar ambos esquemas antes de consultar la preferencia del navegador.
  esquema.content = "light dark";
  const sistema = window.matchMedia("(prefers-color-scheme: dark)");
  const barra = meta("theme-color");

  // Algunos navegadores oscurecen el fondo del sistema incluso cuando
  // la consulta de preferencia indica claro. Comprobarlo sin mostrar nada.
  function oscurecimientoDetectado() {
    if (!document.body || window.matchMedia("(forced-colors: active)").matches ||
        !window.CSS || !CSS.supports("background-color", "Canvas")) return false;
    const prueba = document.createElement("div");
    prueba.style.cssText = "display:none;color-scheme:light;background-color:Canvas";
    document.body.appendChild(prueba);
    const fondo = getComputedStyle(prueba).backgroundColor;
    prueba.remove();
    const canales = fondo.match(/^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/);
    return !!canales && canales.slice(1).every(canal => Number(canal) < 128);
  }

  function aplicar() {
    const automatico = preferencia === "auto";
    raiz.dataset.idnModo = preferencia;
    const soporte = automatico ? "light dark" : preferencia === "oscuro" ? "dark" : "only light";
    if (esquema.content !== soporte) esquema.content = soporte;
    const oscuro = automatico ? sistema.matches || oscurecimientoDetectado() : preferencia === "oscuro";
    raiz.dataset.idnTema = oscuro ? "oscuro" : "claro";
    barra.content = oscuro ? "#0d1c30" : "#ffffff";
    if (!abrir) return;
    const detalle = preferencia === "auto" ? (oscuro ? " (oscuro)" : " (claro)") : "";
    panel.querySelector(".idn-tema-actual").textContent = oscuro ? "Tema actual: oscuro" : "Tema actual: claro";
    abrir.title = "Cambiar tema · " + nombres[preferencia] + detalle;
    abrir.setAttribute("aria-label", abrir.title);
    for (const opcion of panel.querySelectorAll("button")) {
      opcion.setAttribute("aria-pressed", String(preferencia === opcion.value));
    }
  }

  // La primera elección se aplica antes de dibujar el contenido.
  aplicar();
  const seguirSistema = () => { if (preferencia === "auto") aplicar(); };
  if (sistema.addEventListener) sistema.addEventListener("change", seguirSistema);
  else sistema.addListener(seguirSistema);
  window.addEventListener("pageshow", seguirSistema);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) seguirSistema();
  });
  window.addEventListener("storage", evento => {
    if (evento.key === clave || evento.key === null) {
      preferencia = leer(evento.newValue);
      aplicar();
    }
  });

  function montar() {
    const menu = document.querySelector("nav.menu");
    if (!menu || document.getElementById("idn-tema")) return;
    const icono = (trazo, clase = "") =>
      '<svg class="' + clase + '" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">' + trazo + '</svg>';
    const sol = icono('<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',"idn-sol");
    const luna = icono('<path d="M20.7 14.1A9 9 0 0 1 9.9 3.3a9 9 0 1 0 10.8 10.8Z"/>',"idn-luna");
    const auto = icono('<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M12 17v3m-4 0h8"/>');
    const selector = document.createElement("div");
    selector.id = "idn-tema";
    selector.innerHTML = `
      <button type="button" id="idn-tema-abrir" aria-expanded="false"
        aria-controls="idn-tema-opciones">${sol}${luna}</button>
      <div id="idn-tema-opciones" role="group" aria-label="Tema de la página" hidden>
        <div class="idn-tema-actual"></div>
        <button type="button" value="auto">${auto}Automático</button>
        <button type="button" value="claro">${sol}Claro</button>
        <button type="button" value="oscuro">${luna}Oscuro</button>
      </div>`;
    abrir = selector.querySelector("#idn-tema-abrir");
    panel = selector.querySelector("#idn-tema-opciones");
    function cerrar(enfocar = false) {
      panel.hidden = true;
      abrir.setAttribute("aria-expanded", "false");
      if (enfocar) abrir.focus({preventScroll:true});
    }
    abrir.addEventListener("click", () => {
      if (!panel.hidden) return cerrar();
      seguirSistema();
      panel.hidden = false;
      abrir.setAttribute("aria-expanded", "true");
    });
    panel.addEventListener("click", evento => {
      const opcion = evento.target.closest("button");
      if (!opcion) return;
      preferencia = leer(opcion.value);
      try {
        if (preferencia === "auto") localStorage.removeItem(clave);
        else localStorage.setItem(clave, preferencia);
      } catch { /* La selección sigue funcionando en la página abierta. */ }
      aplicar();
      cerrar(true);
    });
    document.addEventListener("keydown", evento => {
      if (evento.key === "Escape" && !panel.hidden) cerrar(true);
    });
    for (const tipo of ["click", "focusin"]) {
      document.addEventListener(tipo, evento => {
        if (!panel.hidden && !selector.contains(evento.target)) cerrar();
      });
    }
    window.addEventListener("hashchange", () => cerrar());
    aplicar();
    menu.append(selector);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", montar, {once:true});
  else montar();
})();
