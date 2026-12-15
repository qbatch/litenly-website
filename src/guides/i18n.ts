/** Languages of the guide pages. English lives at the root; the others under /<lang>/. */
export const langs = ['en', 'ko', 'ja', 'es', 'de', 'fr'] as const;
export type Lang = (typeof langs)[number];
export const otherLangs = langs.filter((lang) => lang !== 'en') as Exclude<Lang, 'en'>[];

/** Each language's own name, for the language menu. */
export const langNames: Record<Lang, string> = {
  en: 'English', ko: '한국어', ja: '日本語', es: 'Español', de: 'Deutsch', fr: 'Français',
};
export const ogLocale: Record<Lang, string> = {
  en: 'en_US', ko: 'ko_KR', ja: 'ja_JP', es: 'es_ES', de: 'de_DE', fr: 'fr_FR',
};

export const isLang = (value: string | undefined): value is Lang => langs.includes(value as Lang);
/** "/" for English, "/ko/" for Korean. */
export const prefix = (lang: Lang) => (lang === 'en' ? '/' : `/${lang}/`);
