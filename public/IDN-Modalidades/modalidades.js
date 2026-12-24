(() => {
  // Para añadir el segundo uniforme, sube uniforme-ef.webp junto a este archivo.
  const carpeta = new URL(".", document.currentScript.src);
  const contacto = document.querySelector('.menu a[href="#contacto"]');
  const main = document.querySelector("main");
  if (!main || !contacto || document.getElementById("vista-modalidades")) return;

  const estilos = document.createElement("link");
  estilos.rel = "stylesheet";
  estilos.href = new URL("modalidades.css", carpeta).href;
  document.head.append(estilos);

  const enlace = document.createElement("a");
  enlace.href = "#modalidades";
  enlace.textContent = "Modalidades";
  contacto.before(enlace);

  const seccion = document.createElement("section");
  seccion.id = "vista-modalidades";
  seccion.className = "pagina";
  seccion.setAttribute("aria-labelledby", "mod-titulo");
  seccion.hidden = true;
  const reloj = `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 6.5v6l4 2"/></svg>`;
  seccion.innerHTML = `
    <div class="mod-contenido">
      <header class="mod-encabezado">
        <div>
          <span>Instituto Divino Niño</span>
          <h1 id="mod-titulo">Modalidades de estudio</h1>
        </div>
        <aside class="mod-nota" aria-label="Material didáctico para ambas modalidades">
            <button type="button" aria-label="No necesitas comprar libros de texto en ninguna modalidad. Los docentes consiguen el material didáctico. Ampliar nota." class="mod-zoom">
              <img data-archivo="nota-libros.webp" loading="lazy" width="1254" height="1254" alt="En todas las modalidades, no es necesario comprar libros de texto. Nuestros docentes se encargan de conseguir el material didáctico.">
              <span class="mod-ampliar">Ampliar nota</span>
            </button>
          </aside>
      </header>
      <article aria-labelledby="mod-presencial" class="mod-bloque mod-presencial">
        <div class="mod-texto">
          <h2 id="mod-presencial">Presencial</h2>
          <p>En el aula, trabajas en equipo con tus compañeros y recibes orientación de tus docentes para resolver tus dudas al momento.</p>
        </div>
        <dl class="mod-horario" aria-label="Horario presencial">
            <div><dt>${reloj} Lunes a viernes</dt><dd>8:00 a. m. – 1:00 p. m.</dd></div>
        </dl>
        <div class="mod-uniformes" role="group" aria-label="Uniformes de la modalidad presencial">
          <div class="mod-diario">
            <h3>Uniforme diario</h3>
            <button type="button" class="mod-zoom" aria-label="Ampliar ilustración del uniforme diario">
            <img data-archivo="uniforme-diario.webp" loading="lazy" width="1199" height="1312" alt="Camisa polo y pantalón a cuadros junto a blusa, jumper a cuadros y calcetines blancos. Ambos conjuntos llevan calzado negro.">
          </button>
          </div>
          <div class="mod-fisica">
            <h3>Uniforme de Educación Física</h3>
            <div class="mod-reserva" role="img" aria-label="Imagen pendiente">
              <svg aria-hidden="true" width="36" height="36" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.4" stroke-linejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="3"/>
                <circle cx="9" cy="9" r="1.8"/>
                <path d="M3 18l5-5 3 3 5-6 5 6"/>
              </svg>
            </div>
          </div>
        </div>
      </article>
      <article aria-labelledby="mod-semed" class="mod-bloque mod-distancia">
        <div class="mod-texto">
          <h2 id="mod-semed">SEMED</h2>
          <p class="mod-nombre">Sistema de Educación Media a Distancia</p>
          <p>Combina el estudio en casa con tutorías presenciales los fines de semana. Así puedes continuar tus estudios mientras trabajas o atiendes otras responsabilidades.</p>
          <dl class="mod-horario" aria-label="Horarios de SEMED">
            <div><dt>${reloj} Sábados</dt><dd>12:30 p. m. – 4:30 p. m.</dd></div>
            <div><dt>${reloj} Domingos</dt><dd>8:30 a. m. – 12 del mediodía</dd></div>
          </dl>
          <div class="mod-acelerado">
            <h3>Programa acelerado</h3>
            <p>Si cumples los requisitos de ingreso, puedes graduarte en un año.</p>
            <a href="#contacto">Consultar requisitos <span aria-hidden="true">→</span></a>
          </div>
        </div>
        <picture>
          <source media="(max-width: 740px)" srcset="Fotos/graduacion-movil.webp">
          <img src="Fotos/graduacion.webp" loading="lazy" width="1280" height="855" alt="Estudiantes del Instituto Divino Niño celebran su graduación con togas azules y estolas doradas.">
        </picture>
      </article>
    </div>
    <dialog aria-label="Imagen ampliada">
      <form method="dialog"><button type="submit" aria-label="Cerrar imagen" autofocus>×</button></form>
      <img alt="">
    </dialog>`;

  const visor = seccion.querySelector("dialog");
  const ampliada = visor.querySelector("img");
  function activarZoom(imagen) {
    imagen.closest("button").addEventListener("click", () => {
      ampliada.src = imagen.src;
      ampliada.alt = imagen.alt;
      visor.showModal();
    });
  }
  seccion.querySelectorAll("img[data-archivo]").forEach(imagen => {
    imagen.src = new URL(imagen.dataset.archivo, carpeta).href;
    activarZoom(imagen);
  });

  // Conserva el espacio vacío hasta que la imagen se cargue correctamente.
  const reserva = seccion.querySelector(".mod-reserva");
  function mostrarUniformeEF(origen) {
    const foto = new Image();
    foto.alt = "Uniforme de Educación Física";
    foto.onload = () => {
      const boton = document.createElement("button");
      boton.type = "button";
      boton.className = "mod-zoom";
      boton.setAttribute("aria-label", "Ampliar uniforme de Educación Física");
      boton.append(foto);
      activarZoom(foto);
      reserva.replaceWith(boton);
    };
    foto.src = origen;
  }
  const observar = new IntersectionObserver(entradas => {
    if (entradas.some(entrada => entrada.isIntersecting)) {
      observar.disconnect();
      mostrarUniformeEF(new URL("uniforme-ef.webp", carpeta).href);
    }
  });
  observar.observe(reserva);

  visor.addEventListener("click", evento => {
    if (evento.target === visor) visor.close();
  });
  window.addEventListener("hashchange", () => {
    if (visor.open) visor.close();
  });
  main.append(seccion);
})();
