import { langs, prefix, type Lang } from './i18n';
import en from './content/en.json';
import ko from './content/ko.json';
import ja from './content/ja.json';
import es from './content/es.json';
import de from './content/de.json';
import fr from './content/fr.json';

export interface Guide {
  slug: string;
  name: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  facts: [string, string][];
  steps: string[];
  tips: string[];
  limits: string[];
  faq: { q: string; a: string }[];
}
export type Content = typeof en & { guides: Record<string, Guide> };

const content = { en, ko, ja, es, de, fr } as unknown as Record<Lang, Content>;
export const ui = (lang: Lang) => content[lang].ui;
export const guide = (id: string, lang: Lang): Guide => content[lang].guides[id];

/** Groups in the order the directory shows them. Ids are the keys in content/en.json. */
export const groups = [
  { id: 'size', guides: ['photo-20kb', 'photo-50kb', 'photo-100kb', 'photo-200kb', 'photo-500kb', 'photo-1mb', 'photo-2mb'] },
  { id: 'photo', guides: ['compress-photo', 'without-quality-loss', 'resize-photo', 'heic-to-jpg', 'online-form', 'email-photo', 'remove-location'] },
  { id: 'video', guides: ['compress-video', 'send-video'] },
  { id: 'pdf', guides: ['compress-pdf', 'photos-to-pdf', 'pdf-to-images'] },
  { id: 'storage', guides: ['free-up-storage'] },
] as const;
export const guideIds: string[] = groups.flatMap((group) => [...group.guides]);

/** Guides shown under "Related": the rest of the group first, then a few from the others. */
export function related(id: string): string[] {
  const own = groups.find((group) => (group.guides as readonly string[]).includes(id))!;
  const near = own.guides.filter((other) => other !== id);
  const pick = (other: string) => !near.includes(other as never) && other !== id;
  const far = ['compress-photo', 'resize-photo', 'compress-video', 'compress-pdf', 'free-up-storage'].filter(pick);
  return [...near, ...far].slice(0, 6);
}

export const landingPath = (lang: Lang) => prefix(lang);
export const directoryPath = (lang: Lang) => `${prefix(lang)}guides/`;
export const guidePath = (id: string, lang: Lang) => `${directoryPath(lang)}${guide(id, lang).slug}/`;

/** The same page in every language, plus x-default (English). */
export function alternates(pathFor: (lang: Lang) => string, site: URL) {
  return [
    ...langs.map((lang) => ({ hreflang: lang, href: new URL(pathFor(lang), site).href })),
    { hreflang: 'x-default', href: new URL(pathFor('en'), site).href },
  ];
}
