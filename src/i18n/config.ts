export const languages = {
  fr: { label: 'Français', short: 'FR', htmlLang: 'fr' },
  en: { label: 'English', short: 'EN', htmlLang: 'en' },
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'fr';
export const langs = Object.keys(languages) as Lang[];

export const localeParams = langs.map((l) => (l === defaultLang ? undefined : l));

export const langFromParam = (locale?: string): Lang =>
  locale && locale in languages ? (locale as Lang) : defaultLang;
