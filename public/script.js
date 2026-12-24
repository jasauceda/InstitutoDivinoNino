const menu = document.querySelectorAll(".menu a");
const precios = document.querySelector(".ver-precios");

function cambiarPagina() {
  const enlace = [...menu].find(a => a.hash === location.hash) || menu[0];
  const pagina = enlace.hash.slice(1);
  menu.forEach(a => {
    if (a === enlace) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  document.querySelectorAll(".pagina").forEach(seccion => {
    seccion.hidden = seccion.id !== "vista-" + pagina;
  });
  precios.hidden = pagina === "admisiones";
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", cambiarPagina);
cambiarPagina();

// Carrusel del Instituto Divino Niño.
// Para cambiar el orden, mueve los bloques completos de esta lista.
(() => {
  const imagenes = [
    {
      archivo: "Carrusel_1.png",
      titulo: "Matrícula 2027",
      descripcion: "Tu futuro comienza aquí. Descubre nuestra oferta académica y forma parte de la familia Divino Niño.",
      alt: "Inscripciones para Básica, Humanidades, Informática y Salud. Programa acelerado en un año y clases los domingos. Contacto al 9839-0491 o 9956-2052.",
      afiche: true
    },
    {
      archivo: "Carrusel_5.webp",
      movil: "Carrusel_5_mov.webp",
      titulo: "Orgullo patrio",
      descripcion: "Celebramos la independencia de Honduras con entusiasmo, civismo y orgullo por nuestra nación.",
      alt: "Estudiantes desfilan con el estandarte y la pancarta del Instituto Divino Niño."
    },
    {
      archivo: "Carrusel_3.webp",
      movil: "Carrusel_3_mov.webp",
      titulo: "Un desfile de talento y tradición",
      descripcion: "Nuestros estudiantes demuestran su talento, disciplina y espíritu de equipo durante las fiestas patrias.",
      alt: "Participación del Instituto Divino Niño en el desfile de Independencia."
    },
    {
      archivo: "Imagen_3.webp",
      movil: "Imagen_3_Mov.webp",
      titulo: "Día de la Hondureñidad",
      descripcion: "Celebramos nuestras raíces, tradiciones y la riqueza cultural de nuestro país.",
      alt: "Estudiantes en la celebración del Día de la Hondureñidad."
    },
    {
      archivo: "Imagen_2.webp",
      movil: "Imagen_2_Mov.webp",
      titulo: "Educación financiera en acción",
      descripcion: "Aprendemos más allá del aula, acercando a nuestros estudiantes al mundo financiero mediante nuestra visita a la CNBS.",
      alt: "Estudiantes durante su visita a la Comisión Nacional de Bancos y Seguros."
    }
  ];

  const galeria = document.querySelector(".carrusel");
  if (!galeria) return;
  const marco = galeria.querySelector(".marco");
  const anterior = galeria.querySelector(".anterior");
  const siguiente = galeria.querySelector(".siguiente");
  const puntos = galeria.querySelector(".indicadores");
  const foto = galeria.querySelector("#foto");
  const rotulo = galeria.querySelector("#rotulo");
  const pantallaMovil = window.matchMedia("(max-width: 740px)");
  let actual = 0;

  // Estilos limitados a la galería. Las flechas quedan junto a los indicadores.
  const estilo = document.createElement("style");
  estilo.textContent = `
    .carrusel .marco { height:auto; aspect-ratio:3/1; overflow:hidden; }
    .carrusel #foto { object-fit:contain; }
    .carrusel .leyendas { display:grid; text-align:center; margin:18px auto 6px; max-width:660px; padding:0 8px; }
    .carrusel .leyendas > div { grid-area:1/1; }
    .carrusel .leyendas [aria-hidden="true"] { visibility:hidden; }
    .carrusel .leyendas h2 { font:bold 22px/1.22 Georgia,serif; color:#1c3653; margin:0; text-wrap:balance; }
    .carrusel .leyendas p { font-size:16px; line-height:1.48; color:#506982; margin:6px 0 0; text-wrap:balance; }
    .carrusel .controles { display:flex; justify-content:center; align-items:center; gap:clamp(6px,3vw,24px); }
    .carrusel .controles .flecha { position:static; transform:none; flex-shrink:0; }
    .carrusel .indicadores { height:56px; align-items:center; }
    .carrusel .ampliar-afiche { display:none; }
    .carrusel #rotulo { font:600 16px/1.4 Arial,sans-serif; text-align:center; }
    @media (max-width:740px) {
      .carrusel .marco { aspect-ratio:3/2; }
      .carrusel .leyendas h2 { font-size:20px; }
      .carrusel .leyendas p { font-size:15px; }
      .carrusel .ampliar-afiche:not([hidden]) {
        display:block; position:absolute; top:87.5%; left:50%; transform:translate(-50%,-50%);
        color:#1c3653; font:bold 14px Arial,sans-serif; padding:10px; white-space:nowrap;
      }
    }
    @media (prefers-reduced-motion:no-preference) {
      .carrusel .leyendas [aria-hidden="false"] { animation:idnAparecer .24s ease-out; }
      @keyframes idnAparecer { from { opacity:0; } to { opacity:1; } }
    }`;
  document.head.append(estilo);

  galeria.querySelector(".muestra")?.remove();
  const ampliar = document.createElement("a");
  ampliar.className = "ampliar-afiche";
  ampliar.textContent = "Ampliar afiche";
  ampliar.target = "_blank";
  ampliar.rel = "noopener";
  marco.append(ampliar);

  const leyendas = document.createElement("div");
  leyendas.className = "leyendas";
  leyendas.setAttribute("aria-live", "polite");
  leyendas.setAttribute("aria-atomic", "true");
  const controles = document.createElement("div");
  controles.className = "controles";
  controles.append(anterior, puntos, siguiente);
  galeria.append(leyendas, controles);
  puntos.replaceChildren();

  imagenes.forEach((imagen, i) => {
    const leyenda = document.createElement("div");
    const titulo = document.createElement("h2");
    const descripcion = document.createElement("p");
    titulo.textContent = imagen.titulo;
    descripcion.textContent = imagen.descripcion;
    leyenda.append(titulo, descripcion);
    leyendas.append(leyenda);
    const boton = document.createElement("button");
    boton.type = "button";
    boton.setAttribute("aria-label", "Mostrar " + imagen.titulo);
    boton.onclick = () => mostrar(i);
    puntos.append(boton);
  });

  function cargarFoto() {
    const imagen = imagenes[actual];
    const archivo = pantallaMovil.matches && imagen.movil ? imagen.movil : imagen.archivo;
    const ruta = "Fotos/" + archivo;
    if (foto.getAttribute("src") === ruta && foto.naturalWidth) return;
    foto.hidden = true;
    rotulo.hidden = true;
    ampliar.hidden = true;
    foto.alt = imagen.alt;
    foto.onload = () => {
      rotulo.hidden = true;
      foto.hidden = false;
      ampliar.hidden = !imagen.afiche;
      if (imagen.afiche) ampliar.href = foto.src;
    };
    foto.onerror = () => {
      if (foto.getAttribute("src") !== "Fotos/" + imagen.archivo) {
        foto.src = "Fotos/" + imagen.archivo;
        return;
      }
      rotulo.textContent = "Imagen no disponible";
      rotulo.hidden = false;
    };
    foto.src = ruta;
  }

  function mostrar(i) {
    actual = (i + imagenes.length) % imagenes.length;
    imagenes.forEach((_, indice) => {
      leyendas.children[indice].setAttribute("aria-hidden", String(indice !== actual));
      const boton = puntos.children[indice];
      if (indice === actual) boton.setAttribute("aria-current", "true");
      else boton.removeAttribute("aria-current");
    });
    cargarFoto();
  }

  anterior.onclick = () => mostrar(actual - 1);
  siguiente.onclick = () => mostrar(actual + 1);
  galeria.addEventListener("keydown", evento => {
    if (evento.key === "ArrowLeft") mostrar(actual - 1);
    if (evento.key === "ArrowRight") mostrar(actual + 1);
  });
  let inicio;
  marco.addEventListener("touchstart", e => {
    inicio = e.touches.length === 1 ? e.touches[0] : null;
  }, {passive:true});
  marco.addEventListener("touchcancel", () => { inicio = null; });
  marco.addEventListener("touchend", e => {
    if (!inicio) return;
    const dx = e.changedTouches[0].clientX - inicio.clientX;
    const dy = e.changedTouches[0].clientY - inicio.clientY;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) mostrar(actual + (dx < 0 ? 1 : -1));
    inicio = null;
  }, {passive:true});
  pantallaMovil.addEventListener("change", cargarFoto);
  mostrar(0);
})();
