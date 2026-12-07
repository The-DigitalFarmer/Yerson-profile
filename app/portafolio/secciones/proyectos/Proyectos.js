import Imagen from "next/image";
import { perfilGitHub } from "../../global/contenido/canales";
import { proyectos } from "./datos";
import { textosProyectos } from "./textos";
import EnlaceExterno from "../../global/componentes/EnlaceExterno";
import SeccionPortafolio from "../../global/componentes/SeccionPortafolio";
import { idProyectos } from "../../global/navegacion/secciones";

// Hasta 800 px la cuadrícula pasa a dos columnas. En pantallas más amplias usa tres.
const tamanosImagen = [
  "(max-width: 400px) calc(100vw - 64px)",
  "(max-width: 800px) 84vw",
  "(max-width: 1152px) 28vw",
  "314px",
].join(", ");

function TarjetaProyecto({ proyecto, textos }) {
  const { id, imagen, enlaceRepositorio, enlaceSitioWeb } = proyecto;
  const enlace = enlaceSitioWeb ?? enlaceRepositorio;

  return (
    <a
      className="tarjeta-proyecto"
      href={enlace}
      target="_blank"
      rel="noopener noreferrer"
      aria-labelledby={id}
    >
      <div className="imagen-proyecto">
        <Imagen
          src={imagen.ruta}
          width={imagen.ancho}
          height={imagen.alto}
          alt={textos.alt}
          sizes={tamanosImagen}
        />
      </div>
      <div className="texto-proyecto">
        <p className="tipo-proyecto">{textos.tipo}</p>
        <h3 id={id}>{textos.nombre}</h3>
        <p className="texto-cuerpo">{textos.descripcion}</p>
      </div>
    </a>
  );
}

export default function Proyectos({ idioma }) {
  const textos = textosProyectos[idioma];

  return (
    <SeccionPortafolio
      className="seccion-contenido seccion-proyectos"
      id={idProyectos}
      tituloId="projects-title"
      etiqueta={textos.etiqueta}
    >
      <div className="cabecera-seccion">
        <h2 className="titulo-contenido" id="projects-title">{textos.titulo}</h2>
        <EnlaceExterno
          className="todos-los-proyectos"
          href={`${perfilGitHub}?tab=repositories`}
        >
          {textos.verTodos} <span aria-hidden="true">→</span>
        </EnlaceExterno>
      </div>
      <div className="cuadricula-proyectos">
        {proyectos.map((proyecto) => (
          <TarjetaProyecto
            proyecto={proyecto}
            textos={textos.proyectos[proyecto.id]}
            key={proyecto.id}
          />
        ))}
      </div>
    </SeccionPortafolio>
  );
}
