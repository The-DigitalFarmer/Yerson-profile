import { iniciarIdioma } from "./idioma.js";
import { iniciarNavegacion } from "./navegacion.js";
import { iniciarEstadoPie } from "./pie-de-pagina.js";

function actualizarAnio() {
  const anio = document.getElementById("anio-copyright");
  if (anio) anio.textContent = String(new Date().getFullYear());
}

actualizarAnio();
window.addEventListener("pageshow", actualizarAnio);

iniciarIdioma();
iniciarNavegacion();
iniciarEstadoPie();
