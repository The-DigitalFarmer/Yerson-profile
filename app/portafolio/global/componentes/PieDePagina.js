import { canalesContacto } from "../contenido/canales";
import { etiquetaSeccion, idContacto, idInicio, seccionesNavegacion } from "../navegacion/secciones";
import { textosComunes } from "./textos";
import AnioCopyright from "./AnioCopyright";
import EnlaceExterno from "./EnlaceExterno";

const seccionesExplorables = seccionesNavegacion.filter(({ id }) => (
  id !== idInicio && id !== idContacto
));

export default function PieDePagina({ idioma }) {
  const textos = textosComunes[idioma].pie;

  return (
    <footer className="pie-de-pagina">
      <div className="cuadricula-pie">
        <div className="marca-pie">
          <a href={`#${idInicio}`} aria-label={textos.inicio}>
            <img src="/assets/svg/tejonBlack.png" alt="" width={44} height={44} loading="lazy" />
            <strong>Renegade</strong>
          </a>
          <p>{textos.descripcion}</p>
        </div>
        <nav className="columna-pie" aria-label={textos.explorar}>
          <h3>{textos.tituloExplorar}</h3>
          {seccionesExplorables.map((seccion) => (
            <a href={`#${seccion.id}`} key={seccion.id}>{etiquetaSeccion(seccion, idioma)}</a>
          ))}
        </nav>
        <nav className="columna-pie" aria-label={textos.contacto}>
          <h3>{textos.tituloConectar}</h3>
          {canalesContacto.map(({ id, enlace, nombre }) => (
            <EnlaceExterno href={enlace} key={id} nuevaPestana={enlace.startsWith("https:")}>
              {nombre} <span aria-hidden="true">↗</span>
            </EnlaceExterno>
          ))}
        </nav>
      </div>
      <div className="datos-pie">
        <span className="nombre-pie">Renegade Foundation</span>
        <span className="derechos-pie">
          © <AnioCopyright anioInicial={new Date().getFullYear()} />
        </span>
        <a className="enlace-inicio-pie" href={`#${idInicio}`}>
          {textos.volverArriba} <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}
