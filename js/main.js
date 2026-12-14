import { iniciarAnimacionScroll } from "./animacion-scroll.js";
import { iniciarFondoAscii } from "./fondo-ascii.js";
import { iniciarIdioma } from "./idioma.js";
import { iniciarNavegacion } from "./navegacion.js";

function actualizarAnio() {
  const anio = document.getElementById("anio-copyright");
  if (anio) anio.textContent = String(new Date().getFullYear());
}

actualizarAnio();
window.addEventListener("pageshow", actualizarAnio);

iniciarIdioma();
iniciarFondoAscii();
iniciarNavegacion();
iniciarAnimacionScroll();
