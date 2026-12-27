import { getEntry, type CollectionEntry } from 'astro:content';
import { defaultLang, type Lang } from '../i18n/config';

export type Cv = CollectionEntry<'cv'>['data'];

export async function getCv(lang: Lang): Promise<Cv> {
  const entry = (await getEntry('cv', lang)) ?? (await getEntry('cv', defaultLang));
  if (!entry) throw new Error(`CV introuvable : src/data/cv/${defaultLang}.yaml`);
  return entry.data;
}

export function formatPeriod(now: string, start?: string, end?: string): string {
  return start ? `${start} – ${end ?? now}` : (end ?? '');
}

export function displayName(name: string): string {
  return name.replace(/\b([A-ZÀ-Ý])([A-ZÀ-Ý]+)\b/g, (_, a, b) => a + b.toLowerCase());
}

export function splitName(name: string): { first: string; nick?: string; last: string } {
  const full = displayName(name);
  const m = full.match(/^(.*?)\s*"([^"]+)"\s*(.*)$/);
  return m ? { first: m[1], nick: m[2], last: m[3] } : { first: full, last: '' };
}

export function getDegrees(cv: Cv) {
  return [
    ...cv.education,
    ...cv.certifications.map((c) => ({
      title: c.title,
      org: c.org,
      end: c.year,
      start: undefined,
      location: undefined,
    })),
  ].sort((a, b) => Number(b.end ?? b.start ?? 0) - Number(a.end ?? a.start ?? 0));
}

// Évalué à la date du build
export function isCurrent(end?: string, today = new Date()): boolean {
  if (!end) return true;
  const m = end.match(/^(?:(\d{1,2})\/)?(\d{4})$/);
  if (!m) return false;
  const year = Number(m[2]);
  const month = m[1] ? Number(m[1]) : 12;
  return year * 12 + month >= today.getFullYear() * 12 + today.getMonth() + 1;
}

export function firstYear(cv: Cv): string | undefined {
  const years = cv.experiences
    .map((x) => x.start?.match(/(\d{4})$/)?.[1])
    .filter((y): y is string => Boolean(y))
    .sort();
  return years[0];
}
