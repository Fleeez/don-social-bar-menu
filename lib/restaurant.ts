/**
 * Restaurante de esta instalación.
 * Cada deploy de menú apunta a un único restaurant_id.
 * Configurar NEXT_PUBLIC_RESTAURANT_ID en Vercel.
 */
const FALLBACK_ID = "55555555-5555-4555-8555-555555555555";

export const RESTAURANT_ID =
  process.env.NEXT_PUBLIC_RESTAURANT_ID?.trim() || FALLBACK_ID;

if (
  process.env.NODE_ENV === "production" &&
  !process.env.NEXT_PUBLIC_RESTAURANT_ID
) {
  console.warn(
    "[menu] NEXT_PUBLIC_RESTAURANT_ID no está configurado; usando fallback de Don Social."
  );
}
