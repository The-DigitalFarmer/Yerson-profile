import Cabecera from "./global/componentes/Cabecera";
import PieDePagina from "./global/componentes/PieDePagina";
import { textosComunes } from "./global/componentes/textos";
import { idInicio } from "./global/navegacion/secciones";
import { obtenerIdioma } from "./global/idioma/idioma-servidor";
import Presentacion from "./secciones/presentacion/Presentacion";
import Perfil from "./secciones/perfil/Perfil";
import Proyectos from "./secciones/proyectos/Proyectos";
import Certificados from "./secciones/certificados/Certificados";
import Contacto from "./secciones/contacto/Contacto";

export default async function Portafolio() {
  const idioma = await obtenerIdioma();

  return (
    <>
      <a className="enlace-saltar" href={`#${idInicio}`}>{textosComunes[idioma].saltarContenido}</a>
      <Cabecera idioma={idioma} />
      <main>
        <Presentacion idioma={idioma} />
        <div className="marco-contenido">
          <Perfil idioma={idioma} />
          <Proyectos idioma={idioma} />
          <Certificados idioma={idioma} />
          <Contacto idioma={idioma} />
        </div>
      </main>
      <div className="marco-contenido">
        <PieDePagina idioma={idioma} />
      </div>
    </>
  );
}
