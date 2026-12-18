import { TEXTOS } from "./textos.js?v=66";

function obtenerTema() {
  return document.documentElement.dataset.tema === "claro" ? "claro" : "oscuro";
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

  actualizarBoton(boton, obtenerTema());

  boton.addEventListener("click", () => {
    const siguiente = obtenerTema() === "claro" ? "oscuro" : "claro";
    document.documentElement.dataset.tema = siguiente;
    actualizarBoton(boton, siguiente);
  });

  window.addEventListener("idioma-cambiado", () => actualizarBoton(boton, obtenerTema()));
}
