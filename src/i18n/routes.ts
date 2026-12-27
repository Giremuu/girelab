import { defaultLang, langs, type Lang } from './config';

export const routeSegments = {
  projets: { en: 'projects' },
  jeux: { en: 'games' },
  'mentions-legales': { en: 'legal-notice' },
} as const satisfies Record<string, Partial<Record<Lang, string>>>;

export type Section = keyof typeof routeSegments;

const isSection = (s: string): s is Section => s in routeSegments;

export function segmentFor(section: Section, lang: Lang): string {
  return (routeSegments[section] as Partial<Record<Lang, string>>)[lang] ?? section;
}

// Les chemins s'écrivent toujours en français, cette fonction les traduit
export function localizePath(path: string, lang: Lang): string {
  const parts = (path.startsWith('/') ? path : `/${path}`).split('/');
  if (parts[1] && isSection(parts[1])) parts[1] = segmentFor(parts[1], lang);
  const localized = parts.join('/');
  return lang === defaultLang ? localized : `/${lang}${localized}`;
}

export function stripLang(path: string): string {
  let lang: Lang = defaultLang;
  let rest = path;
  for (const l of langs) {
    if (l === defaultLang) continue;
    if (path === `/${l}` || path === `/${l}/`) return '/';
    if (path.startsWith(`/${l}/`)) {
      lang = l;
      rest = path.slice(l.length + 1);
      break;
    }
  }
  const parts = rest.split('/');
  const section = (Object.keys(routeSegments) as Section[]).find((s) => segmentFor(s, lang) === parts[1]);
  if (section) parts[1] = section;
  return parts.join('/');
}
