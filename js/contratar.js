const TEXTO_COPIADO = { en: "Copied", es: "Copiado" };

export function iniciarContratar() {
  const dialogo = document.getElementById("contratar");
  const disparador = document.querySelector(".boton-contratar");
  const cabecera = document.querySelector(".cabecera");
  let temporizadorCopia;

  function colocar() {
    if (!dialogo.matches(":popover-open")) return;
    const altoCabecera = cabecera?.offsetHeight ?? 0;
    const rect = disparador.getBoundingClientRect();

    if (rect.bottom < altoCabecera || rect.top > innerHeight) {
      dialogo.hidePopover();
      return;
    }

    const superior = rect.top - 10 - dialogo.offsetHeight;
    const encima = superior >= altoCabecera + 8;
    dialogo.style.left = `${Math.max(12, Math.min(rect.left, innerWidth - 12 - dialogo.offsetWidth))}px`;
    dialogo.style.top = `${Math.max(8, Math.min(encima ? superior : rect.bottom + 10, innerHeight - dialogo.offsetHeight - 8))}px`;
    dialogo.style.transformOrigin = encima ? "bottom left" : "top left";
  }

  if (dialogo && disparador) {
    dialogo.addEventListener("toggle", () => {
      const abierto = dialogo.matches(":popover-open");
      disparador.setAttribute("aria-expanded", String(abierto));

      if (abierto) {
        colocar();
        window.addEventListener("scroll", colocar, { passive: true });
        window.addEventListener("resize", colocar);
      } else {
        window.removeEventListener("scroll", colocar);
        window.removeEventListener("resize", colocar);
        clearTimeout(temporizadorCopia);
        const estado = dialogo.querySelector('[role="status"]');
        if (estado) estado.textContent = "";
      }
    });
  }

  document.querySelectorAll("[data-copiar-email]").forEach((boton) => {
    const estado = boton.closest(".email-contratar")?.querySelector('[role="status"]');

    boton.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(boton.dataset.copiarEmail);
      } catch (error) {
        return;
      }

      if (!estado) return;
      const idioma = document.documentElement.lang === "es" ? "es" : "en";
      estado.textContent = TEXTO_COPIADO[idioma];
      clearTimeout(temporizadorCopia);
      temporizadorCopia = setTimeout(() => {
        estado.textContent = "";
      }, 1800);
    });
  });
}
