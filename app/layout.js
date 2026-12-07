import "./portafolio/global/estilos/portafolio.css";
import { rutaRetrato } from "./portafolio/secciones/presentacion/datos";
import { obtenerIdioma } from "./portafolio/global/idioma/idioma-servidor";
import { textosSitio } from "./portafolio/global/idioma/textos-sitio";

export async function generateMetadata() {
  const idioma = await obtenerIdioma();
  const textos = textosSitio[idioma];

  return {
    title: textos.titulo,
    description: textos.descripcion,
    icons: {
      icon: [
        {
          url: "/assets/svg/tejonBlack.png",
          sizes: "1254x1254",
          type: "image/png",
        },
      ],
    },
  };
}

export const viewport = { themeColor: "#171717", colorScheme: "dark" };

export default async function DisposicionPortafolio({ children: contenido }) {
  const idioma = await obtenerIdioma();

  return (
    <html lang={idioma}>
      <head>
        <link rel="preload" as="image" href={rutaRetrato} fetchPriority="high" />
      </head>
      <body>{contenido}</body>
    </html>
  );
}
