import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Fusionne les classes CSS en utilisant clsx et tailwind-merge.
 * 
 * @param inputs - Les classes CSS à fusionner.
 * @returns Une chaîne de caractères contenant les classes fusionnées.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Ajoute un paramètre de version (?v=...) à une URL locale d'asset afin de contourner
 * le cache navigateur/CDN lorsque le fichier est remplacé sous le même nom.
 */
export function appendAssetVersion(url: string, version?: string): string {
  if (!version) return url;
  const separator = url.includes("?") ? "&" : "?";
  return `${url}${separator}v=${encodeURIComponent(version)}`;
}
