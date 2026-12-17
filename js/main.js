import { iniciarIdioma } from "./idioma.js?v=48";
import { construirNavegacion, iniciarNavegacion } from "./navegacion.js?v=48";
import { iniciarTema } from "./tema.js?v=48";

function actualizarAnio() {
  const anio = document.getElementById("anio-copyright");
  if (anio) anio.textContent = String(new Date().getFullYear());
}

actualizarAnio();
window.addEventListener("pageshow", actualizarAnio);

construirNavegacion();
iniciarIdioma();
iniciarTema();
iniciarNavegacion();
