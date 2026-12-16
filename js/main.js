import { iniciarIdioma } from "./idioma.js";
import { construirNavegacion, iniciarNavegacion } from "./navegacion.js";

function actualizarAnio() {
  const anio = document.getElementById("anio-copyright");
  if (anio) anio.textContent = String(new Date().getFullYear());
}

actualizarAnio();
window.addEventListener("pageshow", actualizarAnio);

construirNavegacion();
iniciarIdioma();
iniciarNavegacion();
