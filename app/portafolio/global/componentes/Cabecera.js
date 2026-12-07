"use client";

import { useRef } from "react";
import EnlacesNavegacion from "./EnlacesNavegacion";
import SelectorIdioma from "./SelectorIdioma";
import { textosComunes } from "./textos";
import { usarMenuMovil } from "../logica/usar-menu-movil";
import { usarSeccionVisible } from "../logica/usar-seccion-visible";
import { idInicio } from "../navegacion/secciones";

export default function Cabecera({ idioma }) {
  const cabecera = useRef(null);
  const { menu, controlMenu, cerrarMenu } = usarMenuMovil(cabecera);
  const seccionActiva = usarSeccionVisible(cabecera);
  const textos = textosComunes[idioma].cabecera;

  return (
    <header className="cabecera" ref={cabecera}>
      <div className="contenido-cabecera">
        <a className="marca" href={`#${idInicio}`} aria-label={textos.inicio} onClick={cerrarMenu}>
          <img src="/assets/svg/tejonBlack.png" alt="" width={32} height={32} loading="lazy" />
          <span>Renegade</span>
        </a>
        <div className="controles-cabecera">
          <nav id="main-navigation" className="navegacion-escritorio" aria-label={textos.navegacionPrincipal}>
            <EnlacesNavegacion idioma={idioma} seccionActiva={seccionActiva} alNavegar={cerrarMenu} />
          </nav>
          <SelectorIdioma idioma={idioma} etiqueta={textos.idioma} />
        </div>
        <details id="mobile-menu" className="menu-movil" ref={menu}>
          <summary
            className="control-menu"
            aria-label={textos.menu}
            aria-controls="mobile-navigation"
            ref={controlMenu}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </summary>
          <nav id="mobile-navigation" aria-label={textos.navegacionMovil}>
            <EnlacesNavegacion idioma={idioma} seccionActiva={seccionActiva} alNavegar={cerrarMenu} />
          </nav>
        </details>
      </div>
    </header>
  );
}
