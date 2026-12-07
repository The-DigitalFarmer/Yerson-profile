import { etiquetaSeccion, seccionesNavegacion } from "../navegacion/secciones";

export default function EnlacesNavegacion({ idioma, seccionActiva, alNavegar }) {
  return seccionesNavegacion.map((seccion) => {
    const { id } = seccion;
    const estaActiva = id === seccionActiva;

    return (
      <a
        key={id}
        href={`#${id}`}
        className={estaActiva ? "enlace-activo" : undefined}
        aria-current={estaActiva ? "location" : undefined}
        onClick={alNavegar}
      >
        {etiquetaSeccion(seccion, idioma)}
      </a>
    );
  });
}
