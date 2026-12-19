const PALETAS = {
  oscuro: { inicio: [40, 56, 128], fin: [126, 176, 214], alfa: 82 },
  claro: { inicio: [64, 88, 160], fin: [140, 182, 214], alfa: 42 },
};
const ANCHO_BUFFER = 190;
const INTERVALO = 1000 / 30;
const TAU = Math.PI * 2;

function pintar(contexto, lienzo, paleta, tiempo) {
  const { width: ancho, height: alto } = lienzo;
  if (!ancho || !alto) return;

  const imagen = contexto.createImageData(ancho, alto);
  const datos = imagen.data;
  const [r1, g1, b1] = paleta.inicio;
  const [r2, g2, b2] = paleta.fin;

  for (let y = 0; y < alto; y++) {
    const ny = y / alto;

    for (let x = 0; x < ancho; x++) {
      const nx = x / ancho;
      const dx = nx - .5;
      const dy = ny - .5;

      let valor =
        Math.sin(nx * TAU * 1.6 + tiempo * .55) +
        Math.sin(ny * TAU * 1.15 - tiempo * .4) +
        Math.sin((nx + ny) * TAU * .85 + tiempo * .3) +
        Math.sin(Math.hypot(dx, dy) * TAU * 2.4 - tiempo * .75);

      valor = Math.min(1, Math.max(0, (valor + 4) / 8));
      const mezcla = valor * valor;
      const indice = (y * ancho + x) * 4;

      datos[indice] = r1 + (r2 - r1) * mezcla;
      datos[indice + 1] = g1 + (g2 - g1) * mezcla;
      datos[indice + 2] = b1 + (b2 - b1) * mezcla;
      datos[indice + 3] = Math.round(Math.pow(valor, 2.4) * paleta.alfa);
    }
  }

  contexto.putImageData(imagen, 0, 0);
}

export function iniciarFondos() {
  const lienzos = document.querySelectorAll("[data-fondo]");
  if (!lienzos.length) return;

  const temaClaro = () => document.documentElement.dataset.tema === "claro";
  const reducido = matchMedia("(prefers-reduced-motion: reduce)");
  let paleta = PALETAS[temaClaro() ? "claro" : "oscuro"];

  new MutationObserver(() => {
    paleta = PALETAS[temaClaro() ? "claro" : "oscuro"];
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-tema"] });

  lienzos.forEach((lienzo) => {
    const contexto = lienzo.getContext("2d");
    if (!contexto) return;

    const inicio = performance.now();
    let visible = false;
    let ultimo = 0;
    let fotograma;

    function ajustar() {
      const caja = lienzo.parentElement.getBoundingClientRect();
      if (!caja.width || !caja.height) return;

      const alto = Math.max(36, Math.round(ANCHO_BUFFER * caja.height / caja.width));
      if (lienzo.width === ANCHO_BUFFER && lienzo.height === alto) return;

      lienzo.width = ANCHO_BUFFER;
      lienzo.height = alto;
      pintar(contexto, lienzo, paleta, (performance.now() - inicio) / 1000);
    }

    function animar(ahora) {
      fotograma = requestAnimationFrame(animar);
      if (!visible || document.hidden || ahora - ultimo < INTERVALO) return;

      ultimo = ahora;
      pintar(contexto, lienzo, paleta, (ahora - inicio) / 1000);
    }

    new IntersectionObserver(([entrada]) => {
      visible = entrada.isIntersecting;
    }).observe(lienzo);

    new ResizeObserver(ajustar).observe(lienzo.parentElement);

    if (reducido.matches) {
      ajustar();
      return;
    }

    ajustar();
    animar(inicio);
    reducido.addEventListener("change", () => {
      if (reducido.matches) {
        cancelAnimationFrame(fotograma);
        ajustar();
      } else {
        animar(performance.now());
      }
    });
  });
}
