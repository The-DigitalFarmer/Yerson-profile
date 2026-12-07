import Imagen from "next/image";
import { certificados } from "./datos";
import { textosCertificados } from "./textos";
import EnlaceExterno from "../../global/componentes/EnlaceExterno";
import SeccionPortafolio from "../../global/componentes/SeccionPortafolio";
import { idCertificados } from "../../global/navegacion/secciones";

export default function Certificados({ idioma }) {
  const textos = textosCertificados[idioma];

  return (
    <SeccionPortafolio className="seccion-contenido seccion-certificados" id={idCertificados} tituloId="titulo-certificados">
      <p className="etiqueta-seccion" id="titulo-certificados">{textos.etiqueta}</p>
      <ul className="cuadricula-certificados">
        {certificados.map(({ id, institucion, anio, enlace }) => {
          const credencial = textos.credenciales[id];

          return (
            <li className="tarjeta-certificado" key={id}>
              <EnlaceExterno
                className="enlace-certificado"
                href={enlace}
                aria-label={credencial.accion}
              >
                <span className="cabecera-certificado">
                  <Imagen
                    className="icono-certificado"
                    src="/assets/svg/platzi.svg"
                    alt=""
                    width={32}
                    height={32}
                  />
                  <span className="flecha-certificado" aria-hidden="true">↗</span>
                </span>
                <span className="pie-certificado">
                  <span className="etiqueta-certificado">{institucion} · {anio}</span>
                  <span className="nombre-certificado">{credencial.nombre}</span>
                </span>
              </EnlaceExterno>
            </li>
          );
        })}
      </ul>
    </SeccionPortafolio>
  );
}
