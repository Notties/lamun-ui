/** A soft two-tone portrait for people without a photo, seeded by name. */
export function v2Avatar(seed: string | number): string {
  let hash = 0;
  for (const char of String(seed).trim().toLowerCase()) hash = (Math.imul(hash, 31) + char.charCodeAt(0)) >>> 0;
  const hue = hash % 360;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="hsl(${hue} 80% 84%)"/><stop offset="1" stop-color="hsl(${(hue + 50) % 360} 65% 62%)"/></linearGradient></defs><rect width="96" height="96" fill="url(#g)"/></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
