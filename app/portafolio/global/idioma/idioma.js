export const IDIOMAS = ["en", "es"];
export const IDIOMA_PREDETERMINADO = "en";
export const COOKIE_IDIOMA = "idioma";

export function normalizarIdioma(valor) {
  return IDIOMAS.includes(valor) ? valor : IDIOMA_PREDETERMINADO;
}

export function elegirTexto(textos, idioma) {
  return textos[normalizarIdioma(idioma)];
}
