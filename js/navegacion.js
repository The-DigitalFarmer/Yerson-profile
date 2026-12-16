const CLAVE_SECCION = "data-seccion";

function obtenerSecciones() {
  return [...document.querySelectorAll(`main section[${CLAVE_SECCION}][id]`)];
}

function crearEnlace(seccion) {
  const enlace = document.createElement("a");
  enlace.setAttribute("href", `#${seccion.id}`);
  enlace.dataset.i18n = `secciones.${seccion.dataset.seccion}`;
  return enlace;
}

export function construirNavegacion() {
  const secciones = obtenerSecciones();

  document.querySelectorAll("[data-navegacion]").forEach((nav) => {
    nav.replaceChildren(...secciones.map(crearEnlace));
  });

  document.querySelectorAll("[data-navegacion-pie]").forEach((nav) => {
    const enlaces = secciones
      .filter((seccion) => seccion.hasAttribute("data-en-pie"))
      .map(crearEnlace);
    nav.append(...enlaces);
  });
}

function leerSeccionVisible(altoCabecera, secciones = obtenerSecciones(), margenAncla) {
  const { innerHeight: altoVentana, scrollY } = window;
  const altoPagina = document.documentElement.scrollHeight;
  const seccionInicial = secciones[0]?.id ?? "";

  if (scrollY > 0 && scrollY + altoVentana >= altoPagina - 1) {
    const destino = secciones.find(({ id }) => `#${id}` === window.location.hash);
    const arriba = destino?.getBoundingClientRect().top;
    if (arriba >= altoCabecera && arriba < altoVentana) return destino.id;
    return secciones.at(-1)?.id ?? seccionInicial;
  }

  const primeraSeccion = secciones[0];
  const margen = margenAncla ?? (primeraSeccion ? parseFloat(getComputedStyle(primeraSeccion).scrollMarginTop) : 0);
  // El enlace activo sigue la posición de las anclas bajo la cabecera.
  const umbral = Math.max(altoCabecera, margen || 0) + 2;
  return secciones.findLast((elemento) => elemento.getBoundingClientRect().top <= umbral)?.id ?? seccionInicial;
}

export function iniciarNavegacion() {
  const cabecera = document.querySelector(".cabecera");
  const menu = document.getElementById("mobile-menu");
  const controlMenu = menu?.querySelector("summary");
  const enlaces = document.querySelectorAll("[data-navegacion] a");

  function cerrarMenu() {
    if (menu) menu.open = false;
  }

  document.querySelectorAll("[data-navegacion] a, [data-cerrar-menu]").forEach((enlace) => {
    enlace.addEventListener("click", cerrarMenu);
  });

  const eventos = new AbortController();
  const opciones = { signal: eventos.signal };

  function cerrarConEscape(evento) {
    if (evento.key !== "Escape" || !menu?.open) return;
    cerrarMenu();
    controlMenu?.focus();
  }

  function cerrarAlPulsarFuera(evento) {
    if (!cabecera?.contains(evento.target)) cerrarMenu();
  }

  const pantallaMovil = window.matchMedia("(max-width: 1020px)");

  document.addEventListener("keydown", cerrarConEscape, opciones);
  document.addEventListener("click", cerrarAlPulsarFuera, opciones);
  pantallaMovil.addEventListener("change", cerrarMenu, opciones);
  window.addEventListener("pagehide", cerrarMenu, opciones);

  const secciones = obtenerSecciones();
  const margenAncla = secciones[0] ? parseFloat(getComputedStyle(secciones[0]).scrollMarginTop) : 0;
  let fotograma;
  let ultimaSeccion = secciones[0]?.id ?? "";

  function marcarSeccionActiva(id) {
    enlaces.forEach((enlace) => {
      const activo = enlace.getAttribute("href") === `#${id}`;
      enlace.classList.toggle("enlace-activo", activo);

      if (activo) enlace.setAttribute("aria-current", "location");
      else enlace.removeAttribute("aria-current");
    });
  }

  function actualizarSeccion() {
    fotograma = undefined;
    const siguiente = leerSeccionVisible(cabecera?.offsetHeight ?? 0, secciones, margenAncla);
    if (siguiente === ultimaSeccion) return;
    ultimaSeccion = siguiente;
    marcarSeccionActiva(siguiente);
  }

  function programarActualizacion() {
    fotograma ??= requestAnimationFrame(actualizarSeccion);
  }

  window.addEventListener("scroll", programarActualizacion, { ...opciones, passive: true });
  window.addEventListener("resize", programarActualizacion, opciones);
  window.addEventListener("hashchange", programarActualizacion, opciones);
  window.addEventListener("pageshow", programarActualizacion, opciones);
  window.addEventListener("idioma-cambiado", programarActualizacion, opciones);

  marcarSeccionActiva(ultimaSeccion);
  actualizarSeccion();
}
