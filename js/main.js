import { iniciarIdioma } from "./idioma.js?v=71";
import { construirNavegacion, iniciarNavegacion } from "./navegacion.js?v=62";
import { iniciarTema } from "./tema.js?v=71";
import { iniciarContratar } from "./contratar.js?v=2";
import { iniciarFondos } from "./fondo.js?v=1";

function actualizarAnio() {
  const anio = document.getElementById("anio-copyright");
  if (anio) anio.textContent = String(new Date().getFullYear());
}

actualizarAnio();
window.addEventListener("pageshow", actualizarAnio);

construirNavegacion();
iniciarIdioma();
iniciarTema();
iniciarContratar();
iniciarFondos();
iniciarNavegacion();
