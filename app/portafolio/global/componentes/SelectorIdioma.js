"use client";

import { useRouter } from "next/navigation";
import { COOKIE_IDIOMA, IDIOMAS } from "../idioma/idioma";

export default function SelectorIdioma({ idioma, etiqueta }) {
  const router = useRouter();

  function cambiarIdioma(nuevoIdioma) {
    if (nuevoIdioma === idioma) return;
    document.cookie = `${COOKIE_IDIOMA}=${nuevoIdioma}; path=/; max-age=31536000; samesite=lax`;
    router.refresh();
  }

  return (
    <div className="selector-idioma" role="group" aria-label={etiqueta}>
      {IDIOMAS.map((codigo) => (
        <button
          key={codigo}
          type="button"
          className={codigo === idioma ? "idioma-activo" : undefined}
          aria-pressed={codigo === idioma}
          onClick={() => cambiarIdioma(codigo)}
        >
          {codigo.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
