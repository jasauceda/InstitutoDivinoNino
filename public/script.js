const pantallaMovil = window.matchMedia("(max-width: 740px)");

const imagenes = [
  {
    url: "Fotos/Carrusel_1.png",
    texto: "Matrícula 2027"
  },
  ...[2, 3, 4].map(n => ({
    get url() {
      const sufijo = pantallaMovil.matches ? "_mov" : "";
      return `Fotos/Carrusel_${n}${sufijo}.webp`;
    },
    texto: `Instituto Divino Niño · Foto ${n - 1}`
  }))
];

pantallaMovil.addEventListener("change", () => mostrar(actual));

// Permite ampliar el afiche desde el celular.
const ampliar = document.createElement("a");
ampliar.href = imagenes[0].url;
ampliar.textContent = "Ampliar afiche";
ampliar.className = "ampliar-afiche";
ampliar.target = "_blank";
ampliar.rel = "noopener";

document.querySelector(".carrusel .marco").append(ampliar);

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

// Galería manual con botones, teclado y gestos.
const carrusel = document.querySelector(".carrusel");
const marco = carrusel.querySelector(".marco");
const indicadores = carrusel.querySelector(".indicadores");
const fondo = carrusel.querySelector(".muestra");
const rotulo = document.querySelector("#rotulo");
const foto = document.querySelector("#foto");
let actual = 0;

imagenes.forEach((imagen, i) => {
  const boton = document.createElement("button");
  boton.setAttribute("aria-label", "Mostrar imagen " + (i + 1));
  boton.onclick = () => mostrar(i);
  indicadores.append(boton);
});

function mostrar(i) {
  actual = (i + imagenes.length) % imagenes.length;
  const imagen = imagenes[actual];
  fondo.dataset.num = actual + 1;
  rotulo.textContent = imagen.texto;
  foto.hidden = true;
  fondo.hidden = rotulo.hidden = false;
  foto.removeAttribute("src");
  if (imagen.url) {
    foto.alt = imagen.texto;
    foto.onload = () => {
      fondo.hidden = rotulo.hidden = true;
      foto.hidden = false;
    };
    foto.src = imagen.url;
  }
  [...indicadores.children].forEach((boton, indice) => {
    if (indice === actual) boton.setAttribute("aria-current", "true");
    else boton.removeAttribute("aria-current");
  });
}
carrusel.querySelector(".anterior").onclick = () => mostrar(actual - 1);
carrusel.querySelector(".siguiente").onclick = () => mostrar(actual + 1);
carrusel.addEventListener("keydown", evento => {
  if (evento.key === "ArrowLeft") mostrar(actual - 1);
  if (evento.key === "ArrowRight") mostrar(actual + 1);
});

let inicio;
marco.addEventListener("touchstart", e => { inicio = e.touches[0]; }, {passive:true});
marco.addEventListener("touchend", e => {
  if (!inicio) return;
  const dx = e.changedTouches[0].clientX - inicio.clientX;
  const dy = e.changedTouches[0].clientY - inicio.clientY;
  if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) mostrar(actual + (dx < 0 ? 1 : -1));
  inicio = null;
});
mostrar(0);
