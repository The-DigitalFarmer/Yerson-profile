const SELECTOR_ANIMABLE = [
  ".etiqueta-seccion",
  ".cabecera-seccion",
  ".introduccion-enfoques",
  ".tarjeta-enfoque",
  ".fila-stack",
  ".tarjeta-proyecto",
  ".tarjeta-certificado",
  ".texto-contacto",
  ".canal-contacto",
  ".marca-pie",
  ".columna-pie",
  ".datos-pie",
].join(", ");

export function iniciarAnimacionScroll() {
  const elementos = Array.from(document.querySelectorAll(SELECTOR_ANIMABLE));
  const reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (reducirMovimiento.matches || !("IntersectionObserver" in window)) return;

  // La clase de partida la añade el JS: si el script no carga, el contenido
  // permanece visible en lugar de quedarse oculto.
  elementos.forEach((elemento) => elemento.classList.add("animacion-scroll"));

  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (!entrada.isIntersecting) return;
        entrada.target.classList.add("animacion-visible");
        observador.unobserve(entrada.target);
      });
    },
    { threshold: 0.15 },
  );

  requestAnimationFrame(() => {
    elementos.forEach((elemento) => observador.observe(elemento));
  });

  reducirMovimiento.addEventListener(
    "change",
    (evento) => {
      if (!evento.matches) return;
      observador.disconnect();
      elementos.forEach((elemento) => elemento.classList.add("animacion-visible"));
    },
    { once: true },
  );
}
