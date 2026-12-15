// Mapa strony dla wyszukiwarek (/sitemap.xml) – powstaje przy budowaniu z listy stron w src/pages. Adresy z „/” na końcu (tak odpowiada Cloudflare).
// Pomijamy strony ukryte przed wyszukiwarkami (noindex) i przekierowania na portal.
import type { APIRoute } from 'astro';

const SKIP = new Set(['404', 'dla-zespolu', 'zapisy-warsztaty', 'szkolarodzeniazapisy']);
const pages = Object.keys(import.meta.glob('./**/*.astro'))
  .map(f => f.replace(/^\.\//, '').replace(/\.astro$/, '').replace(/(^|\/)index$/, ''))
  .filter(p => !SKIP.has(p) && !p.includes('['))
  .sort();

export const GET: APIRoute = ({ site }) => {
  const root = String(site ?? 'https://medi3.pl').replace(/\/$/, '') + import.meta.env.BASE_URL.replace(/\/$/, '');
  const urls = pages.map(p => `  <url><loc>${root}/${p}${p ? "/" : ""}</loc></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'content-type': 'application/xml; charset=utf-8' } });
};
