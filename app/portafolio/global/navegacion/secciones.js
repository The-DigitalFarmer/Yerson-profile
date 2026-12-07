export const idInicio = "Home";
export const idPerfil = "About Me";
export const idProyectos = "Projects";
export const idCertificados = "Certificates";
export const idContacto = "Contact";

export const seccionesNavegacion = [
  { id: idInicio, etiqueta: { en: "Home", es: "Inicio" } },
  { id: idPerfil, etiqueta: { en: "About Me", es: "Sobre mí" } },
  { id: idProyectos, etiqueta: { en: "Projects", es: "Proyectos" } },
  { id: idCertificados, etiqueta: { en: "Certificates", es: "Certificados" } },
  { id: idContacto, etiqueta: { en: "Contact", es: "Contacto" } },
];

export function etiquetaSeccion({ etiqueta }, idioma) {
  return etiqueta[idioma] ?? etiqueta.en;
}
