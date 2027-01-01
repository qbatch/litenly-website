import type { APIRoute } from 'astro';
import { langs, type Lang } from '../guides/i18n';
import { alternates, directoryPath, guideIds, guidePath, landingPath } from '../guides/guides';
import { withBase } from '../data/site';
import { pagePaths, platforms } from '../data/platforms';

/**
 * Date the page text last changed, sent as <lastmod>. Search engines ignore lastmod once it proves
 * wrong, so change it only when guide or landing text changes, not on every build.
 */
const lastmod = '2026-12-28';

/** One <url> per language of a page, each listing every language as an alternate. */
function localized(pathFor: (lang: Lang) => string, site: URL) {
  const links = alternates((lang) => withBase(pathFor(lang)), site)
    .map((item) => `<xhtml:link rel="alternate" hreflang="${item.hreflang}" href="${item.href}"/>`)
    .join('');
  return langs.map((lang) => `<url><loc>${new URL(withBase(pathFor(lang)), site).href}</loc><lastmod>${lastmod}</lastmod>${links}</url>`).join('\n');
}

export const GET: APIRoute = ({ site }) => {
  const base = site!;
  const platformPaths = platforms.flatMap((p) => Object.values(pagePaths(p.id)).filter((path) => path !== undefined));
  const plain = ['/support/', '/privacy-policy/', ...platformPaths].map((path) => `<url><loc>${new URL(withBase(path), base).href}</loc><lastmod>${lastmod}</lastmod></url>`);
  const pages = [
    localized(landingPath, base),
    localized(directoryPath, base),
    ...guideIds.map((id) => localized((lang) => guidePath(id, lang), base)),
    ...plain,
  ];
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${pages.join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
