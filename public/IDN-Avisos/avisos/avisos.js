(() => {
  // AVISOS DEL INSTITUTO DIVINO NIÑO
  // Rellena una línea vacía con la fecha del evento (día/mes/año) y el mensaje.
  // Conserva las comillas y la coma final. Puedes copiar tantas líneas como necesites.
  // Los espacios vacíos quedan ocultos y las fechas más recientes aparecen primero.
  const avisos = [
    { fecha: "08/02/2027", descripcion: "Iniciamos las clases del año escolar 2027. ¡Les damos la bienvenida al Instituto Divino Niño!" },
    { fecha: "", descripcion: "" },
    { fecha: "", descripcion: "" },
    { fecha: "", descripcion: "" },
    { fecha: "", descripcion: "" },
    { fecha: "", descripcion: "" },
    { fecha: "", descripcion: "" },
  ];

  // Para cambiar la imagen de portada, guarda la nueva en esta misma carpeta.
  const portada = "inicio-clases-2027.webp";
  const textoPortada = "Inicio de clases, lunes 8 de febrero de 2027. Instituto Divino Niño.";

  // A partir de aquí se genera la pestaña automáticamente.
  const carpeta = new URL(".", document.currentScript.src);
  const contacto = document.querySelector('.menu a[href="#contacto"]');
  const principal = document.querySelector("main");
  if (!contacto || !principal || document.getElementById("vista-avisos")) return;

  const estilos = document.createElement("link");
  estilos.rel = "stylesheet";
  estilos.href = new URL("avisos.css", carpeta).href;
  document.head.append(estilos);

  const enlace = document.createElement("a");
  enlace.href = "#avisos";
  enlace.textContent = "Avisos";
  contacto.after(enlace);

  const seccion = document.createElement("section");
  seccion.id = "vista-avisos";
  seccion.className = "pagina";
  seccion.hidden = true;
  seccion.setAttribute("aria-labelledby", "titulo-avisos");
  seccion.innerHTML = `
    <div class="idn-mural">
      <img class="idn-anuncio" width="2172" height="724" loading="lazy" decoding="async" alt="">
      <h2 id="titulo-avisos">Tablón de avisos</h2>
      <ul class="idn-avisos" role="list" aria-labelledby="titulo-avisos"></ul>
    </div>`;
  const imagen = seccion.querySelector("img");
  imagen.alt = textoPortada;
  imagen.src = new URL(portada, carpeta).href;
  const lista = seccion.querySelector("ul");

  function leerFecha(texto) {
    const partes = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(texto);
    if (!partes) return null;
    const [, dia, mes, anio] = partes.map(Number);
    const valor = new Date(Date.UTC(anio, mes - 1, dia));
    return valor.getUTCDate() === dia && valor.getUTCMonth() === mes - 1 &&
      valor.getUTCFullYear() === anio ? valor : null;
  }

  const datos = [];
  for (const aviso of avisos) {
    const descripcion = aviso.descripcion.trim();
    const fecha = leerFecha(aviso.fecha.trim());
    if (fecha && descripcion) datos.push({ fecha, descripcion });
    else if (aviso.fecha.trim() || descripcion) console.warn("Revisa la fecha y la descripción del aviso", aviso);
  }
  datos.sort((a, b) => b.fecha - a.fecha);
  const formato = new Intl.DateTimeFormat("es-HN", {
    weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC"
  });
  const mes = new Intl.DateTimeFormat("es-HN", { month: "short", timeZone: "UTC" });
  for (const {fecha, descripcion} of datos) {
    const item = document.createElement("li");
    item.innerHTML = `
      <div class="idn-calendario" aria-hidden="true"><span></span><b></b></div>
      <div class="idn-mensaje"><time></time><p></p></div>`;
    item.querySelector("span").textContent = mes.format(fecha).replace(".", "");
    item.querySelector("b").textContent = String(fecha.getUTCDate()).padStart(2, "0");
    const fechaTexto = formato.format(fecha).replace(",", "");
    const tiempo = item.querySelector("time");
    tiempo.dateTime = fecha.toISOString().slice(0, 10);
    tiempo.textContent = fechaTexto[0].toUpperCase() + fechaTexto.slice(1);
    item.querySelector("p").textContent = descripcion;
    lista.append(item);
  }
  if (!datos.length) {
    const mensaje = document.createElement("p");
    mensaje.textContent = "Por el momento no hay avisos.";
    lista.replaceWith(mensaje);
  }
  principal.append(seccion);
})();
