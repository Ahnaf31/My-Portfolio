import type { ImageMetadata } from 'astro';
import rainbowSymphony from '../assets/images/project-rainbow-symphony.jpg';
import giantSportsCards from '../assets/images/project-giant-sports-cards.jpg';
import worldOfReading from '../assets/images/project-wor.jpg';
import readyPrepGo from '../assets/images/project-ready-prep-go.jpg';

export type MockupKind = 'digantonir' | 'school' | 'clinic' | 'mgk';

export interface Fact {
  label: string;
  value: string;
  /** Shorter wording used on screens 640 px and narrower */
  short?: string;
  mono?: boolean;
}

export interface Action {
  label: string;
  /** Shorter label used on screens 640 px and narrower */
  short?: string;
  href: string;
  external?: boolean;
}

export interface FeaturedProject {
  name: string;
  tags: { label: string; short?: string; accent?: boolean }[];
  description: string;
  facts: Fact[];
  mockup: MockupKind;
  frameUrl: string;
  /** Button-style action */
  primary: Action;
  /** Underlined text action */
  secondary: Action;
  mirrored?: boolean;
}

export interface GridProject {
  name: string;
  category: string;
  place: string;
  host: string;
  outcome: string;
  role: string;
  stack: string;
  url?: string;
  image?: ImageMetadata;
  /** Shown when there is no screenshot yet */
  mockup?: MockupKind;
  tint: string;
}

/**
 * "Read the case study" has no page yet (launch blocker in the handoff doc).
 * Until the pages exist it points to the project list.
 */
const CASE_STUDY_PENDING = '#work';

export const featured: FeaturedProject[] = [
  {
    name: 'DigantoNir',
    tags: [
      { label: 'Business website', accent: true },
      { label: 'Hotel & convention centre', short: 'Hotel' },
      { label: 'Kishoreganj' },
    ],
    description:
      'A bilingual website for a hotel and convention centre. Guests browse the rooms and book online, in Bangla or English.',
    facts: [
      { label: 'My role', value: 'Lead developer' },
      {
        label: 'What I built',
        value: 'Room pages, online booking flow, Bangla and English versions',
        short: 'Room pages, online booking, Bangla and English versions',
      },
      { label: 'Stack', value: 'Laravel', mono: true },
    ],
    mockup: 'digantonir',
    frameUrl: 'digantanir.com',
    primary: { label: 'Visit website', href: 'https://digantanir.com/en', external: true },
    secondary: { label: 'Read the case study', short: 'Case study', href: CASE_STUDY_PENDING },
  },
  {
    name: 'School Management System',
    tags: [{ label: 'Custom software', accent: true }, { label: 'Schools & madrasas' }],
    description:
      'One system to run a school: admissions, attendance, fees and exam results, Bangla first. Built so many schools and madrasas can each run on it.',
    facts: [
      { label: 'My role', value: 'Lead developer' },
      {
        label: 'What I built',
        value: 'Separate logins for admin, HR, teachers and more; admissions, attendance, fees and results',
        short: 'Separate logins for admin, HR, teachers and more',
      },
      { label: 'Stack', value: 'Next.js · TypeScript · Supabase', mono: true },
      {
        label: 'Status',
        value: 'First school, with three branches, onboarding in January 2027. Now offered to schools in Bangladesh.',
      },
    ],
    mockup: 'school',
    frameUrl: 'School dashboard',
    primary: { label: 'Read the case study', href: CASE_STUDY_PENDING },
    secondary: { label: 'Ask for a live walkthrough', short: 'Ask for a walkthrough', href: '#contact' },
    mirrored: true,
  },
  {
    name: 'Kishoreganj Clinic + MediLab',
    tags: [{ label: 'Custom software', accent: true }, { label: 'Healthcare' }, { label: 'Kishoreganj' }],
    description:
      'Patients book a doctor online and see their place in the queue, live. The clinic and its lab run on one shared system.',
    facts: [
      { label: 'My role', value: 'Lead developer' },
      {
        label: 'What I built',
        value: 'Clinic website, lab website, online booking and a live queue, on one shared system',
        short: 'Clinic and lab websites, booking and a live queue',
      },
      { label: 'Stack', value: 'Next.js · TypeScript · Supabase', mono: true },
    ],
    mockup: 'clinic',
    frameUrl: 'Clinic · book a doctor',
    primary: { label: 'Read the case study', href: CASE_STUDY_PENDING },
    secondary: { label: 'Ask for a live walkthrough', short: 'Ask for a walkthrough', href: '#contact' },
  },
];

export const grid: GridProject[] = [
  {
    name: 'Rainbow Symphony',
    category: 'Shopify',
    place: 'USA',
    host: 'rainbowsymphony.com',
    outcome:
      'A specialty store for stickers, decals and eclipse glasses. I built new Shopify pages, sections and product page layouts.',
    role: 'Front-end developer at Coalition Technologies',
    stack: 'Shopify · Liquid',
    url: 'https://rainbowsymphony.com',
    image: rainbowSymphony,
    tint: '#E4E7F0',
  },
  {
    name: 'Giant Sports Cards',
    category: 'Shopify',
    place: 'USA',
    host: 'giantsportscards.com',
    outcome: 'An online sports-card store. I built collection filters and product page layouts.',
    role: 'Front-end developer at Coalition Technologies',
    stack: 'Shopify · Liquid',
    url: 'https://giantsportscards.com',
    image: giantSportsCards,
    tint: '#EFE4DA',
  },
  {
    name: 'World of Reading',
    category: 'Shopify',
    place: 'USA',
    host: 'wor.com',
    outcome: 'An online store for foreign-language books. Front-end, accessibility and performance work.',
    role: 'Front-end developer',
    stack: 'Shopify · Accessibility',
    url: 'https://www.wor.com',
    image: worldOfReading,
    tint: '#E2E6EF',
  },
  {
    name: 'Ready Prep Go',
    category: 'Shopify',
    place: 'Ireland',
    host: 'readyprepgo.ie',
    outcome: 'An online store for an Irish food brand, built from scratch on Shopify.',
    role: 'Shopify developer',
    stack: 'Shopify · Liquid',
    url: 'https://readyprepgo.ie',
    image: readyPrepGo,
    tint: '#DFF0E2',
  },
  {
    name: 'Meine Gesunde Küche',
    category: 'WordPress',
    place: 'My own project',
    host: 'meinegesundekueche.de',
    outcome:
      'My own German-language blog: healthy recipes, meal prep and everyday routines. I built it and run it on WordPress.',
    role: 'Owner and developer',
    stack: 'WordPress',
    url: 'https://meinegesundekueche.de/',
    mockup: 'mgk',
    tint: '#E5EBDD',
  },
];

export const categoryTags = [
  { label: 'Custom software · 2', accent: true },
  { label: 'Business website · 1', accent: true },
  { label: 'Shopify & e-commerce · 4' },
  { label: 'WordPress · 1' },
];
