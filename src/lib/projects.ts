import { getCollection, type CollectionEntry } from 'astro:content';
import { defaultLang, type Lang } from '../i18n/config';
import { localizePath } from '../i18n/routes';
import { useTranslations } from '../i18n/ui';

type Entry = CollectionEntry<'projects'>;
export type Kind = Entry['data']['kind'];

export interface Project {
  slug: string;
  lang: Lang;
  entry: Entry;
  data: Entry['data'];
  fallback: boolean;
}

export const section: Record<Kind, 'jeux' | 'projets'> = {
  game: 'jeux',
  tool: 'projets',
  script: 'projets',
};

const isKnownStatus = (s: string): s is 'wip' | 'archived' => s === 'wip' || s === 'archived';
export const statusKind = (status: string) => (isKnownStatus(status) ? status : 'release');
export const statusLabel = (status: string, lang: Lang) =>
  isKnownStatus(status) ? useTranslations(lang)(`status.${status}`) : status;

export const projectUrl = (p: Project) => localizePath(`/${section[p.data.kind]}/${p.slug}/`, p.lang);

const split = (id: string) => {
  const [lang, ...rest] = id.split('/');
  return { lang, slug: rest.join('/') };
};

export async function getProjects(kinds: Kind[], lang: Lang): Promise<Project[]> {
  const all = await getCollection('projects', (p) => import.meta.env.DEV || !p.data.draft);
  const bySlug = new Map<string, Partial<Record<string, Entry>>>();
  for (const e of all) {
    const { lang: l, slug } = split(e.id);
    bySlug.set(slug, { ...bySlug.get(slug), [l]: e });
  }
  const out: Project[] = [];
  for (const [slug, versions] of bySlug) {
    const entry = versions[lang] ?? versions[defaultLang];
    if (!entry || !kinds.includes(entry.data.kind)) continue;
    out.push({ slug, lang, entry, data: entry.data, fallback: !versions[lang] });
  }
  return out.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
