import { site as app, withBase } from '../data/site';
import type { Lang } from './i18n';

const abs = (path: string, site: URL) => new URL(withBase(path), site).href;

/** The app itself. No ratings or reviews: the pages must not claim any. */
export const appJsonLd = (lang: Lang, description: string) => ({
  '@context': 'https://schema.org',
  '@type': 'MobileApplication',
  name: app.fullName,
  operatingSystem: 'iOS 17 or later, iPadOS 17 or later',
  applicationCategory: 'UtilitiesApplication',
  inLanguage: lang,
  description,
  downloadUrl: app.appStoreUrl,
  installUrl: app.appStoreUrl,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
});

export const breadcrumbJsonLd = (items: { name: string; path: string }[], site: URL) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.name, item: abs(item.path, site) })),
});

export const faqJsonLd = (faq: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map((item) => ({ '@type': 'Question', name: item.q, acceptedAnswer: { '@type': 'Answer', text: item.a } })),
});

export const listJsonLd = (items: { name: string; path: string }[], site: URL) => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  itemListElement: items.map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.name, url: abs(item.path, site) })),
});
