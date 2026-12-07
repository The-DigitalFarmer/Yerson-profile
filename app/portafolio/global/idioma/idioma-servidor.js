import { cookies } from "next/headers";
import { COOKIE_IDIOMA, normalizarIdioma } from "./idioma";

export async function obtenerIdioma() {
  const almacen = await cookies();
  return normalizarIdioma(almacen.get(COOKIE_IDIOMA)?.value);
}
