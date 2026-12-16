/** Links de rota e de mapa a partir do endereço ou coordenadas. */
export function linkGoogleMaps(busca: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(busca)}`;
}

export function linkWaze(busca: string): string {
  return `https://waze.com/ul?q=${encodeURIComponent(busca)}&navigate=yes`;
}

/** Endereço do mapa incorporado. Só é carregado depois que o visitante pede (LGPD-04). */
export function urlMapaIncorporado(busca: string): string {
  return `https://www.google.com/maps?q=${encodeURIComponent(busca)}&output=embed&hl=pt-BR`;
}
