const ALTO_LINEA_APROXIMADO = 22;

export function iniciarEstadoPie() {
  const linea = document.getElementById("linea-pie");
  const porcentaje = document.getElementById("porcentaje-pie");
  if (!linea || !porcentaje) return;

  let fotograma;

  function actualizar() {
    fotograma = undefined;
    const documento = document.documentElement;
    const recorrido = documento.scrollHeight - window.innerHeight;
    const progreso = recorrido > 0 ? Math.min(1, Math.max(0, window.scrollY / recorrido)) : 0;
    const totalLineas = Math.max(1, Math.round(documento.scrollHeight / ALTO_LINEA_APROXIMADO));
    const numeroLinea = Math.min(totalLineas, Math.round(progreso * (totalLineas - 1)) + 1);

    linea.textContent = `${numeroLinea},1`;

    if (progreso <= 0) porcentaje.textContent = "Top";
    else if (progreso >= 1) porcentaje.textContent = "Bot";
    else porcentaje.textContent = `${Math.round(progreso * 100)}%`;
  }

  function programar() {
    fotograma ??= requestAnimationFrame(actualizar);
  }

  const eventos = new AbortController();
  const opciones = { signal: eventos.signal };

  window.addEventListener("scroll", programar, { ...opciones, passive: true });
  window.addEventListener("resize", programar, opciones);
  window.addEventListener("pageshow", actualizar, opciones);

  actualizar();
}
