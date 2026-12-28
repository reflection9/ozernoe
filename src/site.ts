import { statSync } from 'node:fs';
import { publicDir } from 'astro:config/server';
import { contactsPage, organization, sections } from './content';

export function sitePath(path = '') {
  return `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\/+/, '')}`;
}

export function imagePath(value?: string) {
  const path = value?.trim();
  if (!path) return;
  if (/^https:\/\//i.test(path)) return path;
  return publicFilePath(path);
}

export function publicFilePath(path: string) {
  const segments = path.replace(/^\/+/, '').split('/');
  if (segments.some((part) => !part || part === '.' || part === '..' || part.includes('\\'))) return;
  const encoded = segments.map(encodeURIComponent).join('/');
  const file = new URL(encoded, publicDir);
  if (statSync(file, { throwIfNoEntry: false })?.isFile()) return sitePath(encoded);
}

export const phoneHref = `tel:${organization.phone.replace(/[^+\d]/g, '')}`;
export const emailHref = `mailto:${organization.email}`;

export const navigation = [
  { title: 'Главная', path: '' },
  ...Object.entries(sections).map(([slug, section]) => ({ title: section.title, path: `${slug}/` })),
  { title: contactsPage.title, path: 'contacts/' },
];
