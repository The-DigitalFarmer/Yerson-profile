import {
  columnasCampo,
  columnasFigura,
  crearCampoAscii,
  filasCampo,
  filasFigura,
  fotogramasPorCiclo,
  obtenerFotogramaAscii,
  proporcionCelda,
} from "./animacion-ascii.js";

const INTERVALO_FOTOGRAMA = 110;

function crearCeldas(celdas, conBrillo = false) {
  const fragmento = document.createDocumentFragment();

  for (const { fila, columna, caracter, tipo, brillo } of celdas) {
    const celda = document.createElement("span");
    celda.style.gridArea = `${fila}/${columna}`;
    celda.textContent = caracter;

    if (conBrillo) {
      celda.dataset.tipo = tipo;
      if (tipo !== "contorno") celda.style.setProperty("--brillo", `${brillo}%`);
    }

    fragmento.append(celda);
  }

  return fragmento;
}

export function iniciarFondoAscii() {
  const campo = document.getElementById("campo-ascii");
  const figura = document.getElementById("figura-ascii");
  if (!campo || !figura) return;

  campo.style.setProperty("--columnas", columnasCampo);
  campo.style.setProperty("--filas", filasCampo);
  figura.style.setProperty("--columnas", columnasFigura);
  figura.style.setProperty("--filas", filasFigura);
  figura.style.setProperty("--proporcion-celda", proporcionCelda);

  campo.replaceChildren(crearCeldas(crearCampoAscii()));

  let fotograma = 0;

  function pintarFigura(paso) {
    figura.replaceChildren(crearCeldas(obtenerFotogramaAscii(paso), true));
  }

  pintarFigura(fotograma);

  const movimientoReducido = window.matchMedia("(prefers-reduced-motion: reduce)");
  let figuraVisible = false;
  let temporizador;

  function detener() {
    if (temporizador === undefined) return;
    window.clearInterval(temporizador);
    temporizador = undefined;
  }

  function reanudar() {
    if (temporizador !== undefined) return;
    temporizador = window.setInterval(() => {
      fotograma = (fotograma + 1) % fotogramasPorCiclo;
      pintarFigura(fotograma);
    }, INTERVALO_FOTOGRAMA);
  }

  function sincronizarReproduccion() {
    if (movimientoReducido.matches) {
      detener();
      if (fotograma !== 0) {
        fotograma = 0;
        pintarFigura(fotograma);
      }
      return;
    }

    if (figuraVisible && !document.hidden) reanudar();
    else detener();
  }

  const observador = new IntersectionObserver(([entrada]) => {
    figuraVisible = entrada.isIntersecting;
    sincronizarReproduccion();
  });

  observador.observe(figura);
  movimientoReducido.addEventListener("change", sincronizarReproduccion);
  document.addEventListener("visibilitychange", sincronizarReproduccion);

  sincronizarReproduccion();
}
