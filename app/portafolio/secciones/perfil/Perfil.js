import Imagen from "next/image";
import { herramientas } from "./datos";
import { textosPerfil } from "./textos";
import SeccionPortafolio from "../../global/componentes/SeccionPortafolio";
import { idPerfil, idCertificados } from "../../global/navegacion/secciones";

export default function Perfil({ idioma }) {
  const textos = textosPerfil[idioma];

  return (
    <SeccionPortafolio className="seccion-contenido seccion-perfil" id={idPerfil} tituloId="about-title" etiqueta={textos.etiqueta}>
      <div className="cuadricula-enfoques">
        <header className="introduccion-enfoques">
          <div>
            <h2 id="about-title"><span>{textos.titulo}</span></h2>
            <p className="texto-introduccion-enfoques">{textos.introduccion}</p>
          </div>
          <nav className="enlaces-enfoques" aria-label={textos.explorar}>
            <a href={`#${idCertificados}`}>{textos.verCertificados}</a>
          </nav>
        </header>
        {textos.enfoques.map((enfoque) => (
          <article className="tarjeta-enfoque" key={enfoque.titulo}>
            <p className="etiqueta-enfoque">{enfoque.etiqueta}</p>
            <h3>{enfoque.titulo}</h3>
            <p className="descripcion-enfoque">{enfoque.descripcion}</p>
            <ul className="etiquetas-enfoque" aria-label={`${enfoque.titulo}`}>
              {enfoque.etiquetas.map((etiqueta) => <li key={etiqueta}>{etiqueta}</li>)}
            </ul>
          </article>
        ))}
      </div>
      <ul className="fila-stack" aria-label={textos.tecnologias}>
        {herramientas.map(({ nombre, logo }) => (
          <li className="cuadro-stack" key={nombre}>
            <Imagen
              className="logo-herramienta"
              src={logo}
              alt={nombre}
              width={40}
              height={40}
            />
          </li>
        ))}
      </ul>
    </SeccionPortafolio>
  );
}
