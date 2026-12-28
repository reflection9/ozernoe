import { createHash } from 'node:crypto';
import { dateKey } from './dates';
import { updates } from './index';

const usedSlugs = new Set<string>();

export const news = updates.news
  .map((item) => {
    const day = dateKey(item.date);
    const legacyId = createHash('sha256').update(JSON.stringify([day, item.title])).digest('hex').slice(0, 12);
    const base = item.id && /^[a-z0-9-]+$/i.test(item.id) ? item.id.toLowerCase() : legacyId;
    let slug = base;
    for (let suffix = 2; usedSlugs.has(slug); suffix++) slug = base + '-' + suffix;
    usedSlugs.add(slug);
    return { ...item, day, slug };
  })
  .sort((a, b) => b.day.localeCompare(a.day));

export type NewsEntry = (typeof news)[number];

export function newsPreview(text: string) {
  const summary = text.trim().replace(/\s+/g, ' ');
  if (summary.length <= 145) return summary;
  const end = summary.lastIndexOf(' ', 145);
  return summary.slice(0, end > 90 ? end : 145) + '…';
}
