import { publicFilePath } from '../site';
import { dateKey } from './dates';
import data from './documents.json';

const meetingCategories = new Map([
  ['notice', 'Уведомление'],
  ['agenda', 'Повестка'],
  ['materials', 'Материалы'],
  ['ballot', 'Бланк голосования'],
  ['minutes', 'Протокол'],
  ['decision', 'Решение'],
]);

interface DocumentRecord {
  title: string;
  category: string;
  date?: string;
  year?: number;
  file: string;
}

const content: { items?: DocumentRecord[] } = data;

export const documents = (content.items ?? []).flatMap((record) => {
  const { title, category, file } = record;
  if (!file?.startsWith('/documents/')) return [];
  const href = publicFilePath(file);
  if (!href) return [];

  const day = dateKey(record.date);
  const year = day ? Number(day.slice(0, 4)) : Number.isInteger(record.year) ? record.year : undefined;
  const extension = file.slice(file.lastIndexOf('.') + 1).toUpperCase();
  return [{ title, category, day, year, href, extension, type: meetingCategories.get(category) }];
}).sort((a, b) => (b.year ?? 0) - (a.year ?? 0) || b.day.localeCompare(a.day) || a.title.localeCompare(b.title, 'ru'));

export type ListedDocument = (typeof documents)[number];

export const meetingsByYear = new Map<number | undefined, ListedDocument[]>();
for (const document of documents) {
  if (!document.type || (document.year && document.year < 2023)) continue;
  const group = meetingsByYear.get(document.year);
  if (group) group.push(document);
  else meetingsByYear.set(document.year, [document]);
}
