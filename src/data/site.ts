export const person = {
  name: 'Ahnaf Shikder Arnob',
  role: 'Full-Stack Developer & Digital Solutions Specialist',
  shortRole: 'Full-Stack Developer',
  email: 'ahnafshikder311@gmail.com',
  phoneDisplay: '+880 1976-821149',
  phoneHref: 'tel:+8801976821149',
  location: 'Uttara, Dhaka, Bangladesh',
} as const;

export const links = {
  whatsapp: 'https://wa.me/8801976821149',
  email: `mailto:${person.email}`,
  linkedin: 'https://www.linkedin.com/in/ahnaf-shikder-arnob-941624238/',
  github: 'https://github.com/ahnaf31',
  cv: '/Ahnaf-Shikder-CV.pdf',
  madeshipped: 'https://www.madeshipped.com/',
  scopioe: 'https://scopioe.com/',
  blog: '/blog.html',
} as const;

export const nav = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Experience', href: '#journey' },
  { label: 'Writing', href: '#writing' },
  { label: 'Contact', href: '#contact' },
] as const;

export const seo = {
  title: 'Ahnaf Shikder Arnob — Full-Stack Developer & Digital Solutions Specialist',
  description:
    'I build custom software, websites and Shopify stores that help businesses run smoothly and sell more. Based in Dhaka, Bangladesh, working with clients worldwide.',
} as const;

export const offers = [
  'Custom business software',
  'Web applications',
  'Business websites',
  'Shopify development',
  'E-commerce stores',
  'WordPress & CMS',
] as const;

export const stats = [
  { value: '20+', caption: 'websites and online stores built' },
  { value: '5', caption: 'countries served: USA, UK, Ireland, Spain, Bangladesh' },
  { value: '2', caption: 'companies started: Madeshipped and Scopioe' },
  { value: '2019', caption: 'working online since' },
] as const;

export const includes = [
  'Launch and hosting setup',
  'Training for your team',
  'Ongoing support after launch',
] as const;
