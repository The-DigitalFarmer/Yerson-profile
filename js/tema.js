import { TEXTOS } from "./textos.js?v=37";

function obtenerTema(sistemaClaro) {
  const tema = document.documentElement.dataset.tema;
  if (tema === "claro" || tema === "oscuro") return tema;
  return sistemaClaro.matches ? "claro" : "oscuro";
}

function actualizarBoton(boton, tema) {
  const idioma = document.documentElement.lang === "es" ? "es" : "en";
  const textos = TEXTOS[idioma].cabecera;
  boton.setAttribute("aria-label", tema === "claro" ? textos.temaOscuro : textos.temaClaro);
  boton.setAttribute("aria-pressed", String(tema === "claro"));
}

export function iniciarTema() {
  const boton = document.querySelector("[data-control-tema]");
  if (!boton) return;

  const sistemaClaro = window.matchMedia("(prefers-color-scheme: light)");

  function aplicarTema(tema) {
    document.documentElement.dataset.tema = tema;
    actualizarBoton(boton, tema);
  }

  actualizarBoton(boton, obtenerTema(sistemaClaro));

  boton.addEventListener("click", () => {
    aplicarTema(obtenerTema(sistemaClaro) === "claro" ? "oscuro" : "claro");
  });

  const alCambiarSistema = () => {
    delete document.documentElement.dataset.tema;
    actualizarBoton(boton, obtenerTema(sistemaClaro));
  };

  if (sistemaClaro.addEventListener) sistemaClaro.addEventListener("change", alCambiarSistema);
  else sistemaClaro.addListener(alCambiarSistema);

  window.addEventListener("idioma-cambiado", () => {
    actualizarBoton(boton, obtenerTema(sistemaClaro));
  });
}
