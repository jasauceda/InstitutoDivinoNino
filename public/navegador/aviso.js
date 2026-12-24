// Instituto Divino Niño · Recomendación de navegador
(() => {
  "use strict";
  if (!/\bSamsungBrowser\//i.test(navigator.userAgent)) return;

  const clave = "idn.avisoNavegador";
  const id = "idn-aviso-navegador";
  const demora = 2000;

  function oculto() {
    for (const tipo of ["localStorage", "sessionStorage"]) {
      try {
        if (window[tipo].getItem(clave) === "1") return true;
      } catch { /* Se puede navegar aunque el almacenamiento esté bloqueado. */ }
    }
    return false;
  }
  if (oculto()) return;

  function mostrar() {
    if (oculto() || document.getElementById(id)) return;

    const estilo = document.createElement("style");
    estilo.textContent = `
      #idn-aviso-navegador {
        --tinta: var(--idn-titulo, #1c3653);
        --papel: var(--idn-panel, #fff);
        --borde: var(--idn-linea, #d3e0ed);
        position: fixed;
        z-index: 8;
        bottom: calc(12px + env(safe-area-inset-bottom, 0px));
        left: 0; right: 0; margin: 0 auto;
        box-sizing: border-box;
        width: min(440px, 100% - 24px);
        max-height: 75vh; max-height: 75dvh;
        overflow: auto;
        padding: 17px 18px 15px;
        border: 1px solid var(--borde);
        border-radius: 18px;
        background: var(--papel);
        color: var(--tinta);
        box-shadow: 0 6px 30px #04182d33, 0 1px 5px #04182d14;
        text-align: left;
        font: 400 15px/1.48 Arial, sans-serif;
      }
      #idn-aviso-navegador .idn-consejo {
        display: flex; align-items: center; gap: 10px;
        font: bold 20px/1.2 Georgia, serif;
      }
      #idn-aviso-navegador svg {
        display: block; flex: none;
        color: #1c3653; background: #f9d5e0;
        border-radius: 50%; padding: 6px;
      }
      #idn-aviso-navegador .idn-mensaje {
        color: var(--idn-texto, #425c75);
        margin: 10px 0 14px;
      }
      #idn-aviso-navegador strong { color: var(--tinta); }
      #idn-aviso-navegador .idn-decision {
        display: flex; align-items: center; flex-wrap: wrap; gap: 8px;
      }
      #idn-aviso-navegador button {
        appearance: none; cursor: pointer; flex: 1 0 auto;
        max-width: 100%; min-height: 44px; border-radius: 10px;
        box-sizing: border-box; padding: 9px 10px;
        font: bold 14px/1.25 Arial, sans-serif;
        border: 1px solid var(--borde); color: var(--tinta); background: transparent;
      }
      #idn-aviso-navegador button:first-child {
        background: var(--tinta); color: var(--papel); border-color: var(--tinta);
      }
      #idn-aviso-navegador button:focus-visible {
        outline: 3px solid var(--idn-rosa, #3476a9); outline-offset: 2px;
      }
      #idn-aviso-navegador button:active { transform: translateY(1px); }
      @media (prefers-reduced-motion: no-preference) {
        #idn-aviso-navegador { animation: idnAvisoEntrada .22s ease-out; }
        @keyframes idnAvisoEntrada { from { opacity: 0; transform: translateY(10px); } }
      }
    `;
    const aviso = document.createElement("aside");
    aviso.id = id;
    aviso.setAttribute("aria-labelledby", "idn-aviso-titulo");
    aviso.innerHTML = `
      <div role="status" aria-atomic="true"></div>
      <div class="idn-decision">
        <button type="button">Entendido</button>
        <button type="button">No volver a mostrar</button>
      </div>`;

    // El espacio final permite desplazar el contenido por encima del aviso.
    const espacio = document.createElement("div");
    espacio.setAttribute("aria-hidden", "true");
    document.head.append(estilo);
    document.body.append(espacio, aviso);
    aviso.firstElementChild.innerHTML = `
      <div class="idn-consejo" id="idn-aviso-titulo">
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24"
          fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round">
          <circle cx="12" cy="12" r="9.5"/>
          <path d="M16.7 7.3 13.6 13.6 7.3 16.7 10.4 10.4Z"/>
        </svg>
        Consejo de navegación
      </div>
      <div class="idn-mensaje">Si la página se ve demasiado oscura en Samsung Internet,
        prueba abrirla en <strong>Google Chrome</strong> u <strong>Opera</strong>.</div>`;

    function ajustar() {
      espacio.style.height = "calc(" + (aviso.offsetHeight + 24) + "px + env(safe-area-inset-bottom, 0px))";
    }
    ajustar();
    const observador = window.ResizeObserver ? new ResizeObserver(ajustar) : null;
    if (observador) observador.observe(aviso);

    function cerrar(permanente) {
      if (permanente) {
        try { localStorage.setItem(clave, "1"); } catch { /* Intentar por sesión. */ }
      }
      try { sessionStorage.setItem(clave, "1"); } catch { /* Cerrar en esta página. */ }
      if (observador) observador.disconnect();
      aviso.remove();
      espacio.remove();
      estilo.remove();
    }
    const [aceptar, recordar] = aviso.querySelectorAll("button");
    aceptar.onclick = () => cerrar(false);
    recordar.onclick = () => cerrar(true);
    aviso.addEventListener("keydown", evento => {
      if (evento.key === "Escape") cerrar(false);
    });
  }
  setTimeout(mostrar, demora);
})();
