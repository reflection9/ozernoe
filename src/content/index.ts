import galleryData from './gallery.json';
import homeData from './home.json';
import organizationData from './organization.json';
import sectionsData from './sections.json';
import updatesData from './updates.json';

export type IconName =
  | 'arrow' | 'arrow-up-right' | 'bell' | 'bolt' | 'calendar' | 'file'
  | 'image' | 'location' | 'menu' | 'news' | 'phone' | 'receipt'
  | 'shield' | 'trash' | 'trees' | 'video' | 'water';

export interface Publication {
  id?: string;
  title: string;
  date?: string;
  text: string;
  image?: string;
  alt?: string;
}

interface Link {
  title: string;
  url: string;
}

interface InfoSection {
  title: string;
  description: string;
  groups: { title: string; description?: string; empty?: string; categories?: string[] }[];
}

const organizationContent: {
  name: string;
  location: string;
  inn: string;
  address: string;
  phone: string;
  email: string;
  hours?: { days: string; time: string }[];
  bankDetails?: { label: string; value: string }[];
  socialLinks?: Link[];
} = organizationData;

export const organization = {
  ...organizationContent,
  hours: organizationContent.hours ?? [],
  bankDetails: organizationContent.bankDetails ?? [],
  socialLinks: organizationContent.socialLinks ?? [],
};

export const home: Omit<typeof homeData, 'hero' | 'quickLinks' | 'infrastructure' | 'rates'> & {
  hero: Omit<typeof homeData.hero, 'background'> & {
    background?: { enabled?: boolean; image?: string };
  };
  quickLinks: { title: string; description: string; path: string; icon: string }[];
  infrastructure: { title: string; items: { title: string; description: string; icon: string }[] };
  rates: { title: string; items: { title: string; amount: string; unit?: string; description?: string }[] };
} = homeData;

const updatesContent: { announcements?: Publication[]; news?: Publication[] } = updatesData;
export const updates = {
  announcements: updatesContent.announcements ?? [],
  news: updatesContent.news ?? [],
};

const galleryContent: { photos?: { image: string; alt: string; caption?: string }[]; videos?: Link[] } = galleryData;
export const gallery = {
  photos: galleryContent.photos ?? [],
  videos: galleryContent.videos ?? [],
};

export const { contacts: contactsPage, ...sectionData } = sectionsData;
export const sections: Record<keyof typeof sectionData, InfoSection> = sectionData;
