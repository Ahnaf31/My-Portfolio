/** Text that has a shorter version for screens 640 px and narrower. */
export interface Copy {
  full: string;
  short?: string;
}

export interface Service {
  title: string;
  description: Copy;
  keywords: string;
  goodFor: string;
}

export const services: Service[] = [
  {
    title: 'Custom software & web applications',
    description: {
      full: 'Replace paper registers and spreadsheets with one system your staff log into. Admissions, bookings, billing, records and reports, with the right access for each person.',
      short:
        'Replace paper registers and spreadsheets with one system your staff log into: admissions, bookings, billing, records and reports.',
    },
    keywords: 'Role-based logins · dashboards & reports · Bangla and English · Next.js · Supabase · Laravel',
    goodFor: 'Schools, madrasas, clinics, labs, hotels and growing businesses',
  },
  {
    title: 'Business websites',
    description: {
      full: 'A fast, clear website that explains what you do and makes it easy for customers to call, message or book — on any phone.',
      short: 'A fast, clear website that explains what you do and makes it easy to call, message or book — on any phone.',
    },
    keywords: 'Mobile-first design · Bangla and English · booking and enquiry forms',
    goodFor: 'Hotels, clinics, schools and local service businesses',
  },
  {
    title: 'Shopify & e-commerce',
    description: {
      full: 'Online stores that load quickly and are easy for your team to run. New stores, custom sections and product pages, or improvements to the store you already have.',
      short:
        'Stores that load quickly and are easy for your team to run: new stores, custom sections and product pages, or improvements to yours.',
    },
    keywords: 'Custom Liquid sections · Metafields & Metaobjects · Shopify Flow · WCAG 2.1 accessibility fixes',
    goodFor: 'Online brands and retailers in the US, UK, Europe and Bangladesh',
  },
  {
    title: 'WordPress & CMS',
    description: {
      full: 'Websites your team can update themselves — pages, posts and products — without breaking the design or calling a developer.',
      short: 'Websites your team can update themselves without breaking the design.',
    },
    keywords: 'WordPress · Gutenberg block editing · clean, editable layouts',
    goodFor: 'Blogs, content sites and small business websites',
  },
  {
    title: 'Deployment & technical support',
    description: {
      full: 'I put your site or system online, set up hosting and domains, train your team, and stay available when something needs fixing or changing.',
      short: 'Hosting, domains, launch, training for your team, and help whenever something needs fixing or changing.',
    },
    keywords: 'Hosting & server setup · domains · training · maintenance',
    goodFor: 'Every project I deliver, and teams who need a developer on call',
  },
];

export type Phase = 'Education' | 'Marketing' | 'Development' | 'Founder';

export interface TimelineEntry {
  year: string;
  phase: Phase;
  title: string;
  body: Copy;
}

export const timeline: TimelineEntry[] = [
  {
    year: '2015',
    phase: 'Education',
    title: 'SSC, Kishoreganj',
    body: { full: 'Secondary school (Science) at Kishoreganj Govt Boys’ High School.' },
  },
  {
    year: '2017',
    phase: 'Education',
    title: 'HSC, Dhaka',
    body: { full: 'Higher secondary (Science) at Trust College, Dhaka.' },
  },
  {
    year: '2018–2023',
    phase: 'Education',
    title: 'BSc at AIUB',
    body: {
      full: 'Computer Science & Software Engineering at American International University-Bangladesh. A PHP course is where I first built for the web.',
      short:
        'Computer Science & Software Engineering at AIUB (American International University-Bangladesh). A PHP course is where I first built for the web.',
    },
  },
  {
    year: '2019–2023',
    phase: 'Marketing',
    title: 'Affiliate marketing & freelance work',
    body: {
      full: 'I ran affiliate campaigns for European audiences and took freelance store work on Fiverr. Every campaign needed its own landing page, so I learned to build them myself.',
      short: 'Affiliate campaigns for European audiences and freelance store work on Fiverr. I built my own landing pages.',
    },
  },
  {
    year: '2023',
    phase: 'Marketing',
    title: 'Aggressive ROI',
    body: {
      full: 'Digital Marketing Executive, January to June 2023: campaigns, client briefs and LinkedIn lead generation for international clients.',
      short: 'Digital Marketing Executive, January to June 2023: campaigns, client briefs and LinkedIn lead generation.',
    },
  },
  {
    year: '2023',
    phase: 'Founder',
    title: 'Co-founded Scopioe',
    body: {
      full: 'After Aggressive ROI I moved into building websites and Shopify stores full time, and started Scopioe, a digital agency, with friends. Larger client projects still go through Scopioe.',
      short: 'Moved into building websites and Shopify stores full time, and started Scopioe, a digital agency, with friends.',
    },
  },
  {
    year: '2025–2026',
    phase: 'Development',
    title: 'Coalition Technologies',
    body: {
      full: 'Front-end developer for a US agency, remote from Dhaka (July 2025 – June 2026). Shopify sections and templates, Metafields, Shopify Flow and WCAG 2.1 accessibility fixes for client stores.',
      short:
        'Front-end developer for a US agency, remote from Dhaka (July 2025 – June 2026). Shopify, Metafields, Flow and WCAG 2.1 fixes.',
    },
  },
  {
    year: '2026',
    phase: 'Founder',
    title: 'Founded Madeshipped',
    body: {
      full: 'My own company for custom software, websites and Shopify. I now build complete systems for businesses in Bangladesh: DigantoNir, a school management system and the Kishoreganj clinic.',
      short:
        'My own company. Complete systems for businesses in Bangladesh: DigantoNir, a school system and the Kishoreganj clinic.',
    },
  },
];

export interface Article {
  href: string;
  date: string;
  /** ISO date for the <time> element */
  isoDate: string;
  readTime: string;
  topic: string;
  title: string;
}

export const articles: Article[] = [
  {
    href: '/post-shopify-app-vs-custom-section-speed.html',
    date: '26 Oct 2026',
    isoDate: '2026-10-26',
    readTime: '6 min',
    topic: 'Shopify',
    title: 'Do Shopify apps slow down your store? App vs custom section',
  },
  {
    href: '/post-my-startup-journey.html',
    date: '26 Oct 2026',
    isoDate: '2026-10-26',
    readTime: '6 min',
    topic: 'Career',
    title: 'My startup journey: from side hustles to Scopioe',
  },
  {
    href: '/post-how-shopify-found-me.html',
    date: '25 Jul 2026',
    isoDate: '2026-07-25',
    readTime: '5 min',
    topic: 'Shopify',
    title: 'How Shopify found me: the Ready Prep Go story',
  },
  {
    href: '/post-how-i-came-into-digital-marketing.html',
    date: '25 Jul 2026',
    isoDate: '2026-07-25',
    readTime: '4 min',
    topic: 'Marketing',
    title: 'How I came into digital marketing',
  },
];

export interface ProcessStepData {
  title: string;
  body: Copy;
}

export const processSteps: ProcessStepData[] = [
  {
    title: 'Discovery',
    body: { full: 'We talk about your business, your customers and what the project has to do.' },
  },
  {
    title: 'Planning',
    body: {
      full: 'You get a written plan: scope, pages or features, timeline and cost.',
      short: 'A written plan: scope, features, timeline and cost.',
    },
  },
  {
    title: 'Development',
    body: {
      full: 'I build in stages and share links you can click through as it grows.',
      short: 'I build in stages and share links you can click through.',
    },
  },
  {
    title: 'Launch',
    body: {
      full: 'We go live together, and I train your team to run it day to day.',
      short: 'We go live together, and I train your team.',
    },
  },
  {
    title: 'Support',
    body: {
      full: 'I stay on for fixes, updates and new features after launch.',
      short: 'Fixes, updates and new features after launch.',
    },
  },
];

/** "Support or something else" is used on both layouts (handoff doc, Readiness and blockers). */
export const inquiryTypes = [
  'Custom software',
  'Business website',
  'Shopify store',
  'WordPress site',
  'Support or something else',
] as const;

export const startOptions = ['As soon as possible', 'In the next 1–3 months', 'Just exploring for now'] as const;

/** Stays empty until two genuine, approved quotes exist; the section only renders with two or more. */
export const testimonials: { quote: string; name: string; role: string; company?: string }[] = [];
