import { TEXTOS } from "./textos.js";

export const IDIOMAS = ["en", "es"];
export const IDIOMA_PREDETERMINADO = "en";
export const COOKIE_IDIOMA = "idioma";

export function normalizarIdioma(valor) {
  return IDIOMAS.includes(valor) ? valor : IDIOMA_PREDETERMINADO;
}

function leerCookie(nombre) {
  const prefijo = `${nombre}=`;
  const cookie = document.cookie
    .split(";")
    .map((parte) => parte.trim())
    .find((parte) => parte.startsWith(prefijo));

  return cookie ? decodeURIComponent(cookie.slice(prefijo.length)) : undefined;
}

function resolverRuta(objeto, ruta) {
  return ruta.split(".").reduce((valor, clave) => valor?.[clave], objeto);
}

export function aplicarIdioma(codigo) {
  const idioma = normalizarIdioma(codigo);
  const textos = TEXTOS[idioma];

  document.documentElement.lang = idioma;
  document.title = textos.sitio.titulo;

  const descripcion = document.querySelector('meta[name="description"]');
  if (descripcion) descripcion.setAttribute("content", textos.sitio.descripcion);

  document.querySelectorAll("[data-i18n]").forEach((elemento) => {
    const valor = resolverRuta(textos, elemento.dataset.i18n);
    if (typeof valor === "string") elemento.textContent = valor;
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach((elemento) => {
    const valor = resolverRuta(textos, elemento.dataset.i18nAriaLabel);
    if (typeof valor === "string") elemento.setAttribute("aria-label", valor);
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((elemento) => {
    const valor = resolverRuta(textos, elemento.dataset.i18nAlt);
    if (typeof valor === "string") elemento.setAttribute("alt", valor);
  });

  const mensajeWhatsApp = textos.contacto.canales.whatsapp.mensaje;
  document.querySelectorAll("[data-enlace-whatsapp]").forEach((enlace) => {
    const base = enlace.dataset.enlaceWhatsapp;
    enlace.href = `${base}?${new URLSearchParams({ text: mensajeWhatsApp })}`;
  });

  document.querySelectorAll(".selector-idioma button").forEach((boton) => {
    const activo = boton.dataset.idioma === idioma;
    boton.classList.toggle("idioma-activo", activo);
    boton.setAttribute("aria-pressed", String(activo));
  });

  window.dispatchEvent(new CustomEvent("idioma-cambiado", { detail: { idioma } }));
}

export function iniciarIdioma() {
  aplicarIdioma(normalizarIdioma(leerCookie(COOKIE_IDIOMA)));

  document.querySelectorAll(".selector-idioma button").forEach((boton) => {
    boton.addEventListener("click", () => {
      const idioma = normalizarIdioma(boton.dataset.idioma);
      document.cookie = `${COOKIE_IDIOMA}=${idioma}; path=/; max-age=31536000; samesite=lax`;
      aplicarIdioma(idioma);
    });
  });
}
