import { perfilGitHub } from "../../global/contenido/canales";
import { rutaRetrato } from "./datos";
import { textosPresentacion } from "./textos";
import FondoAscii from "../../global/componentes/FondoAscii";
import EnlaceExterno from "../../global/componentes/EnlaceExterno";
import { idInicio, idPerfil, idProyectos } from "../../global/navegacion/secciones";

export default function Presentacion({ idioma }) {
  const textos = textosPresentacion[idioma];

  return (
    <section id={idInicio} className="presentacion" aria-labelledby="hero-title">
      <div className="distribucion-presentacion">
        <FondoAscii />
        <div className="texto-presentacion">
          <h1 id="hero-title">
            <span><span className="rol-presentacion">{textos.titulo[0]}</span><span className="rol-backend">{textos.titulo[1]}</span></span><span>{textos.titulo[2]}</span>
          </h1>
          <p className="descripcion-presentacion">{textos.descripcion}</p>
          <div className="acciones-presentacion">
            <a className="boton boton-principal" href={`#${idProyectos}`}>
              <span className="icono-reproducir" aria-hidden="true" /> {textos.explorarProyectos}
            </a>
            <EnlaceExterno className="boton boton-secundario" href={perfilGitHub}>{textos.queRol}</EnlaceExterno>
          </div>
          <div className="deririgir-presentacion">
            <a className="explorar-enlaces">{textos.marca}</a>
            <a className="explorar-enlaces explorar-habilidades" href={`#${idPerfil}`}>{textos.descubrirStack}</a>
          </div>
        </div>
        <div className="zona-perfil">
          <div className="marco-perfil" aria-hidden="true">
            <span className="esquina-marco superior-izquierda"></span>
            <span className="esquina-marco superior-derecha"></span>
            <span className="esquina-marco inferior-izquierda"></span>
            <span className="esquina-marco inferior-derecha"></span>
            <div className="orbita-perfil" aria-hidden="true"></div>
          </div>
          <img
            className="retrato"
            src={rutaRetrato}
            width="600"
            height="820"
            alt={textos.retrato}
            loading="lazy"
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  );
}
