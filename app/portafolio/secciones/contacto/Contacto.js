import { canalesContacto } from "../../global/contenido/canales";
import { textosContacto } from "./textos";
import LogoSocial from "../../global/componentes/LogoSocial";
import EnlaceExterno from "../../global/componentes/EnlaceExterno";
import SeccionPortafolio from "../../global/componentes/SeccionPortafolio";
import { idContacto } from "../../global/navegacion/secciones";

function IconoDeContacto({ canal }) {
  if (canal !== "gmail") return <LogoSocial nombre={canal} />;

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 5h18v14H3Zm0 1 9 7 9-7" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="miter" />
    </svg>
  );
}

export default function Contacto({ idioma }) {
  const textos = textosContacto[idioma];
  const canalesDestacados = canalesContacto.filter(({ id }) => textos.canales[id]);

  return (
    <SeccionPortafolio className="seccion-contacto" id={idContacto} tituloId="contact-title" etiqueta={textos.etiqueta}>
      <div className="distribucion-contacto">
        <div className="texto-contacto">
          <h2 className="titulo-seccion" id="contact-title">{textos.titulo}</h2>
          <p className="descripcion-contacto">{textos.descripcion}</p>
        </div>
        <nav className="canales-contacto" aria-label={textos.etiqueta}>
          {canalesDestacados.map(({ id, nombre, enlace }) => {
            const canal = textos.canales[id];
            const href = id === "whatsapp"
              ? `${enlace}?${new URLSearchParams({ text: canal.mensaje })}`
              : enlace;

            return (
              <EnlaceExterno
                key={id}
                className={id === "gmail" ? "canal-contacto canal-contacto--gmail" : "canal-contacto"}
                href={href}
                aria-label={canal.accesible}
              >
                <span className="cabecera-canal">
                  <IconoDeContacto canal={id} />
                  <span aria-hidden="true">↗</span>
                </span>
                <strong>{nombre}</strong>
                <span className="invitacion-canal">{canal.invitacion}</span>
              </EnlaceExterno>
            );
          })}
        </nav>
      </div>
    </SeccionPortafolio>
  );
}
